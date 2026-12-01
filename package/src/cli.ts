#!/usr/bin/env node
/**
 * area-framework validate [dir]
 *   Validates a registry directory (default: ./registry) against the rules of AREA.
 * area-framework validate legacy [file]
 *   Validates an app's legacy list (default: .area/legacy.yaml) against the registry of this version.
 * area-framework types [file] [--out path] [--import-from module]
 *   Writes the TypeScript types of an app: AREA names and the legacy names of its list (default:
 *   .area/legacy.yaml; without that file, AREA names only). Prints to stdout without --out.
 *
 * Validation prints every error and exits with status 1 when it finds one.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

import { parse } from 'yaml';

import { registry } from './generated/registry.ts';
import { LEGACY_FILE, legacyTypes, validateLegacy, type LegacyList } from './legacy.ts';
import { loadRegistry } from './load.ts';
import type { Registry } from './schema.ts';
import { validateRegistry } from './validate.ts';

const USAGE = `Usage:
  area-framework validate [path/to/registry]
  area-framework validate legacy [${LEGACY_FILE}]
  area-framework types [${LEGACY_FILE}] [--out path] [--import-from module]`;

function usage(): never {
  console.error(USAGE);
  process.exit(2);
}

function report(errors: readonly string[], warnings: readonly string[], ok: string): void {
  for (const w of warnings) console.log(`warning: ${w}`);
  for (const e of errors) console.log(`error: ${e}`);
  if (errors.length) {
    console.log(`${errors.length} error(s)`);
    process.exit(1);
  }
  if (ok) console.log(ok);
}

/** Reads and checks a legacy list; undefined when the default file is absent and allowed to be. */
function readLegacy(path: string, optional: boolean): LegacyList | undefined {
  if (!existsSync(path)) {
    if (optional) return undefined;
    report([`missing file: ${path}`], [], '');
  }
  let data: unknown;
  try {
    data = parse(readFileSync(path, 'utf8'));
  } catch (cause) {
    report([`${path}: invalid YAML, ${(cause as Error).message.split('\n')[0]}`], [], '');
  }
  const result = validateLegacy(data, registry as Registry);
  report(result.errors.map((e) => `${path}: ${e}`), result.warnings.map((w) => `${path}: ${w}`), '');
  return data as LegacyList;
}

const args = process.argv.slice(2);
const [command] = args;
if (command === '--help' || command === '-h') {
  console.log(USAGE);
  process.exit(0);
}

if (command === 'validate' && args[1] === 'legacy') {
  if (args.length > 3) usage();
  const path = args[2] ?? LEGACY_FILE;
  readLegacy(path, false);
  console.log(`${path}: legacy list OK`);
} else if (command === 'validate') {
  if (args.length > 2) usage();
  const loaded = loadRegistry(args[1] ?? 'registry');
  if (loaded.errors.length) report(loaded.errors, [], '');
  const result = validateRegistry(loaded.files);
  report(result.errors, result.warnings, 'registry OK');
} else if (command === 'types') {
  let file: string | undefined;
  let out: string | undefined;
  let importFrom: string | undefined;
  for (let i = 1; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--out') out = args[++i] ?? usage();
    else if (arg === '--import-from') importFrom = args[++i] ?? usage();
    else if (!arg.startsWith('-') && file === undefined) file = arg;
    else usage();
  }
  const path = file ?? LEGACY_FILE;
  const list = readLegacy(path, file === undefined);
  const source = legacyTypes(list, registry as Registry, { importFrom, source: list ? path : undefined });
  if (out) {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, source);
    console.log(`${out}: ${Object.keys(list?.events ?? {}).length} legacy event(s), AREA ${registry.area_version}`);
  } else {
    process.stdout.write(source);
  }
} else {
  usage();
}
