/**
 * The legacy list of an app (`.area/legacy.yaml`): the events it already sent when it adopted AREA,
 * each with the AREA event it fills and the mapping of its properties and values, or marked as the
 * app's own when it fills none.
 *
 * - `validateLegacy()` checks a parsed list against the registry.
 * - `legacyTypes()` writes the TypeScript types of the app: AREA names and legacy names, the
 *   properties of each legacy event under the names it sends. Any other name breaks the build.
 *
 * Both are pure: the command line reads and writes the files.
 */

import type { Event, Property, Registry } from './schema.ts';
import type { ValidationResult } from './validate.ts';

/** A property of a legacy event: the AREA property it fills, by name alone or with its values. */
export type LegacyProperty =
  | string
  | {
      /** The AREA property. */
      readonly as: string;
      /** The values the app sends that differ from AREA's: `{ <app value>: <AREA value> }`. */
      readonly values?: { readonly [appValue: string]: string };
    };

/** An event the app already sent at adoption, which fills an AREA event. */
export interface LegacyFillingEvent {
  /** The AREA event it fills. */
  readonly as: string;
  readonly own?: never;
  /** Its properties whose names (or values) differ from AREA's: `{ <app property>: <AREA property> }`. */
  readonly properties?: { readonly [appProperty: string]: LegacyProperty };
}

/** An event of the app's own it already sent at adoption: it fills no AREA event, and keeps its name and its properties. */
export interface LegacyOwnEvent {
  readonly own: true;
  readonly as?: never;
  readonly properties?: never;
}

/** One event the app already sent at adoption. */
export type LegacyEvent = LegacyFillingEvent | LegacyOwnEvent;

/** The content of `.area/legacy.yaml`. */
export interface LegacyList {
  /** The version of AREA the app followed at adoption. */
  readonly area_version: string;
  /** The day the list closed, as YYYY-MM-DD. */
  readonly adopted_at: string;
  /** Keyed by the name the app sends. */
  readonly events?: { readonly [appEvent: string]: LegacyEvent };
}

/** The default path of the legacy list in an app's repo. */
export const LEGACY_FILE = '.area/legacy.yaml';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = any;

const isDict = (v: unknown): v is Record<string, Loose> => typeof v === 'object' && v !== null && !Array.isArray(v);
const show = (v: unknown) => JSON.stringify(v);

function eventProps(e: Event): { name: string; optional: boolean }[] {
  return [
    ...(e.properties?.required ?? []).map((name) => ({ name, optional: false })),
    ...(e.properties?.optional ?? []).map((name) => ({ name, optional: true })),
  ];
}

function closedList(p: Property | undefined): readonly string[] | undefined {
  return p && Array.isArray(p.values) && p.values.every((v) => typeof v === 'string') ? p.values : undefined;
}

/**
 * Checks a parsed legacy list against the registry: its header, that each event either fills an AREA
 * event (`as`) or is the app's own (`own: true`), that each property fills a property of the AREA
 * event, and that each mapped value belongs to the AREA property's closed list.
 */
export function validateLegacy(data: unknown, registry: Registry): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const error = (msg: string) => errors.push(msg);

  if (!isDict(data)) return { errors: ['the legacy list is not a mapping'], warnings };
  for (const key of Object.keys(data)) {
    if (!['area_version', 'adopted_at', 'events'].includes(key)) error(`unknown key ${show(key)}`);
  }
  if (typeof data.area_version !== 'string' || !/^\d+\.\d+\.\d+$/.test(data.area_version)) {
    error(`area_version: ${show(data.area_version)} is not a version such as "0.3.0"`);
  }
  const adopted = data.adopted_at;
  const date = typeof adopted === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(adopted) ? new Date(`${adopted}T00:00:00Z`) : null;
  if (!date || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== adopted) {
    error(`adopted_at: ${show(adopted)} is not a date such as "2026-12-01"`);
  }

  const events = data.events ?? {};
  if (!isDict(events)) {
    error('events: not a mapping of event names');
    return { errors, warnings };
  }

  const areaEvents = new Map(registry.events.events.map((e) => [e.name, e]));
  const areaProps = new Map(registry.properties.properties.map((p) => [p.name, p]));
  const filled = new Map<string, string>();

  for (const [name, entry] of Object.entries(events)) {
    const where = `event ${name}`;
    if (!name.trim()) error('events: empty event name');
    if (areaEvents.has(name)) {
      const own = isDict(entry) && 'own' in entry;
      error(`${where}: already an AREA event, ${own ? 'an own event cannot carry its name' : 'it needs no legacy entry'}`);
    }
    if (isDict(entry) && 'own' in entry) {
      if ('as' in entry) error(`${where}: has both "as" and "own", keep one: "as" when it fills an AREA event, "own: true" when it fills none`);
      if (entry.own !== true) error(`${where}: "own" is ${show(entry.own)}, its only value is true`);
      if ('properties' in entry) error(`${where}: an own event keeps its properties as they are, "properties" only goes with "as"`);
      for (const key of Object.keys(entry)) {
        if (!['as', 'own', 'properties'].includes(key)) error(`${where}: unknown key ${show(key)}`);
      }
      continue;
    }
    if (!isDict(entry) || typeof entry.as !== 'string') {
      error(`${where}: needs "as", the AREA event it fills, or "own: true" when it fills none`);
      continue;
    }
    const target = areaEvents.get(entry.as);
    if (!target) {
      error(`${where}: "as" ${show(entry.as)} is not an AREA event`);
      continue;
    }
    if (target.stability === 'deprecated') warnings.push(`${where}: fills ${entry.as}, which is deprecated`);
    const twin = filled.get(entry.as);
    if (twin) error(`${where}: ${entry.as} is already filled by ${twin}`);
    filled.set(entry.as, name);
    for (const key of Object.keys(entry)) {
      if (!['as', 'properties'].includes(key)) error(`${where}: unknown key ${show(key)}`);
    }

    const properties = entry.properties ?? {};
    if (!isDict(properties)) {
      error(`${where}: properties is not a mapping`);
      continue;
    }
    const own = new Set(eventProps(target).map((p) => p.name));
    const mappedTo = new Map<string, string>();
    for (const [appProp, mapping] of Object.entries(properties)) {
      const pwhere = `${where}, property ${appProp}`;
      const spec = typeof mapping === 'string' ? { as: mapping } : mapping;
      if (!isDict(spec) || typeof spec.as !== 'string') {
        error(`${pwhere}: give the AREA property, by name or as { as, values }`);
        continue;
      }
      if (!own.has(spec.as)) {
        error(`${pwhere}: ${show(spec.as)} is not a property of ${entry.as}`);
        continue;
      }
      const other = mappedTo.get(spec.as);
      if (other) error(`${pwhere}: ${spec.as} is already filled by ${other}`);
      mappedTo.set(spec.as, appProp);
      if (appProp !== spec.as && own.has(appProp)) {
        error(`${pwhere}: ${appProp} is itself a property of ${entry.as}, the mapping would hide it`);
      }
      for (const key of Object.keys(spec)) {
        if (!['as', 'values'].includes(key)) error(`${pwhere}: unknown key ${show(key)}`);
      }
      if (spec.values === undefined) {
        if (typeof mapping !== 'string' && appProp === spec.as) error(`${pwhere}: maps to itself with no values`);
        continue;
      }
      if (!isDict(spec.values) || !Object.keys(spec.values).length) {
        error(`${pwhere}: values is not a mapping of app values to AREA values`);
        continue;
      }
      const list = closedList(areaProps.get(spec.as));
      for (const [appValue, areaValue] of Object.entries(spec.values)) {
        if (typeof areaValue !== 'string') error(`${pwhere}: value ${appValue} maps to ${show(areaValue)}, not a string`);
        else if (list && !list.includes(areaValue)) {
          error(`${pwhere}: value ${appValue} maps to ${show(areaValue)}, outside the closed list of ${spec.as}`);
        }
      }
    }
  }
  return { errors, warnings };
}

// ─── Types ──────────────────────────────────────────────────────────────────────

const lit = (value: string) => `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const union = (values: readonly string[]) => (values.length ? [...new Set(values)].map(lit).join(' | ') : 'never');
const key = (name: string) => (/^[A-Za-z_$][\w$]*$/.test(name) ? name : lit(name));

export interface LegacyTypesOptions {
  /** The module the types import from. Default: `area-framework`. */
  readonly importFrom?: string;
  /** The path of the list, written in the header. */
  readonly source?: string;
}

/**
 * The TypeScript module of an app: `AppEventName` (AREA names, minus those a legacy event fills,
 * plus the legacy names) and `AppPropertiesOf`, with each legacy event's properties under the names
 * and values it sends. The registry does not know the properties of an own event: its type accepts
 * any. The list must be valid (`validateLegacy`). Without a list, the module only re-exports the
 * AREA names.
 */
export function legacyTypes(list: LegacyList | undefined, registry: Registry, options: LegacyTypesOptions = {}): string {
  const from = options.importFrom ?? 'area-framework';
  const events = Object.entries(list?.events ?? {});
  const filling = events.flatMap(([name, e]) => (e.own ? [] : [[name, e.as] as const]));
  const areaEvents = new Map(registry.events.events.map((e) => [e.name, e]));
  const areaProps = new Map(registry.properties.properties.map((p) => [p.name, p]));

  let out = `// Generated by \`area-framework types\`${options.source ? ` from ${options.source}` : ''}. Do not edit: change the list instead.
// AREA ${registry.area_version}${list ? `, list adopted on ${list.adopted_at} under AREA ${list.area_version}` : ', no legacy list'}.

import type { AppValues, EventName, EventProperties, PropertyValues } from ${lit(from)};

type NoAppValues = Record<never, never>;

/** The events the app already sent at adoption, under their own names. */
export type LegacyEventName = ${union(events.map(([name]) => name))};

/** The AREA events a legacy event fills: the app sends the legacy name instead. */
export type FilledEventName = ${union(filling.map(([, as]) => as))};

/** Every event the app may send: AREA's, and its legacy events in place of those they fill. */
export type AppEventName = Exclude<EventName, FilledEventName> | LegacyEventName;

/** The AREA event each legacy event fills. */
export const LEGACY_EVENTS = {${filling.map(([name, as]) => `\n  ${key(name)}: ${lit(as)},`).join('')}${filling.length ? '\n' : ''}} as const;

/** The properties of each legacy event, under the names and values it sends. */
export interface LegacyEventProperties<A extends AppValues = NoAppValues> {
`;
  for (const [name, entry] of events) {
    if (entry.own) {
      out += `  /** The app's own event: AREA does not know its properties. */\n  ${key(name)}: { readonly [property: string]: unknown };\n`;
      continue;
    }
    const target = areaEvents.get(entry.as);
    if (!target) throw new Error(`event ${name}: "as" ${show(entry.as)} is not an AREA event (run validateLegacy first)`);
    const renamed = new Map<string, { appName: string; values?: { readonly [appValue: string]: string } }>();
    for (const [appProp, mapping] of Object.entries(entry.properties ?? {})) {
      const spec = typeof mapping === 'string' ? { as: mapping } : mapping;
      renamed.set(spec.as, { appName: appProp, values: spec.values });
    }
    const fields = eventProps(target).map(({ name: areaName, optional }) => {
      const mapped = renamed.get(areaName);
      const appName = mapped?.appName ?? areaName;
      const base = `PropertyValues<A>[${lit(areaName)}]`;
      let type = `EventProperties<A>[${lit(entry.as)}][${lit(areaName)}]`;
      if (mapped?.values) {
        const appValues = Object.keys(mapped.values);
        const replaced = Object.values(mapped.values);
        type = `Exclude<${base}, ${union(replaced)}> | ${union(appValues)}`;
        if (closedList(areaProps.get(areaName))) {
          const list = closedList(areaProps.get(areaName)) ?? [];
          type = union([...list.filter((v) => !replaced.includes(v)), ...appValues]);
        }
      }
      return `    ${key(appName)}${optional ? '?' : ''}: ${mapped?.values ? type : `NonNullable<${type}>`};`;
    });
    out += `  /** Fills ${entry.as}. */\n  ${key(name)}: {${fields.length ? `\n${fields.join('\n')}\n  ` : ''}};\n`;
  }
  out += `}

/** The properties of one event the app may send. */
export type AppPropertiesOf<E extends AppEventName, A extends AppValues = NoAppValues> = E extends LegacyEventName
  ? LegacyEventProperties<A>[E]
  : E extends EventName
    ? EventProperties<A>[E]
    : never;
`;
  return out;
}
