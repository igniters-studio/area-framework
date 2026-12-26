# area-framework

The registry of the [AREA Framework](https://igniters-studio.github.io/area-framework/), for mobile
app analytics: its events, properties and their closed lists, mechanics and KPIs, as JSON and as
TypeScript types, with the validator of the registry.

The package version is the version of AREA. Pin the version your tracking plan follows: when a
new version renames an event or a value of a closed list, your build says where. You keep the
name you already send by declaring it in your legacy list, or adopt the new one: AREA never forces
an app to rename an event it already sends.

```sh
npm install area-framework
```

## Types

Every event of the registry, with its required and optional properties:

```ts
import type { EntryPoint, EventName, PropertiesOf } from 'area-framework';

const opened: PropertiesOf<'app_opened'> = {
  entry_point: 'notification',
  is_first_launch: false,
};
```

The properties whose closed list belongs to each app (`feature_name`, `screen_name`,
`core_action_type`…) are `string` by default. Pass your own lists to narrow them:

```ts
import type { EventProperties } from 'area-framework';

type MyApp = { core_action_type: 'run_logged'; feature_name: 'export' | 'search' };

const used: EventProperties<MyApp>['feature_used'] = { feature_name: 'export' };
```

Also exported: `PillarId`, `MechanicId`, `Verb`, `CoreEventName`, `KpiId`, `ReferenceKpiId`,
`PropertyName` and its scopes, one union per closed list (`EntryPoint`, `PermissionType`,
`NotificationType`…), `CommonProperties`, `UserProperties`, `PropertyValues`, and the shape of the
registry files (`Registry`, `Event`, `Property`, `Kpi`…).

## Legacy events

An app that adopts AREA with events it already sends keeps their names. It lists them once, at
adoption, in `.area/legacy.yaml`: for each one, the AREA event it fills, and its properties and
values when their names differ. An event of the app's own, which fills no AREA event, is marked
`own: true`: it keeps its name and its properties, and counts in no KPI of AREA. The list then
closes: every new event follows AREA, and only a rename by AREA adds a line. A list closed before
0.5.0 may add its own events once ([the rule](https://igniters-studio.github.io/area-framework/spec/conventions/#renaming-and-evolving)).

```yaml
area_version: 0.5.0
adopted_at: 2026-12-01
events:
  workout_saved:
    as: core_action_completed
    properties:
      workout_kind: core_action_type
  session_started:
    as: app_opened
    properties:
      source:
        as: entry_point
        values: { push: notification, home_icon: icon }
  account_logout:
    own: true
```

Check it against the registry, then write your app's types from it:

```sh
npx area-framework validate legacy
npx area-framework types --out src/analytics/area.gen.ts
```

```ts
import type { AppEventName, AppPropertiesOf } from './area.gen';

declare function track<E extends AppEventName>(event: E, properties: AppPropertiesOf<E>): void;

track('workout_saved', { workout_kind: 'run' }); // a legacy event, under its own names
track('account_logout', {}); // an own event, with the properties it already has
track('feature_used', { feature_name: 'export' }); // an AREA event
track('core_action_completed', { core_action_type: 'run' }); // error: workout_saved fills it
track('workout_logged', {}); // error: neither AREA nor the list knows it
```

`AppEventName` is every AREA event, minus those a legacy event fills, plus the legacy names.
Without `.area/legacy.yaml`, `types` writes the AREA names only, so every app can generate the same
file. Run it before your type check (in `prebuild`, for instance), or commit its output.
`AppPropertiesOf<E, A>` takes your app-defined lists as `PropertiesOf` does.

## Data

```ts
import { AREA_VERSION, registry } from 'area-framework';

registry.kpis.kpis.filter((kpi) => kpi.reference);
```

The same data as one JSON document: `area-framework/registry.json`. Nothing in the package reads
the file system or the network, so it can be imported from an app.

## Validator

Validates a registry directory against the rules of AREA: empty keys and values (a sign of
malformed YAML), naming, reserved names, the verb vocabulary, and consistency between the files.

```sh
npx area-framework validate path/to/registry
```

It prints each error and exits with status 1 when it finds one. From code: `validateRegistry()`, and
`validateLegacy()` and `legacyTypes()` for a legacy list.

## Licenses

- The registry data (`registry.json`, the `registry` object and the types generated from it) is
  under [CC0 1.0](LICENSE-registry).
- The code (validator, generator, command line) is under [Apache 2.0](LICENSE).

The spec itself is at https://github.com/igniters-studio/area-framework.
