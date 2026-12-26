# 0002. Legacy events are mapped once

- Status: accepted, amended by [0003](0003-own-events-in-the-legacy-list.md) (own events)
- Date: 2026-12-01

## Context

An event an app already sends carries a history: its KPIs read it over months, its dashboards
point to it. Renaming it cuts those KPIs off from their past, or forces the team to merge two
names in every chart.

The spec already let an existing event keep its name when its meaning is right, recorded in the
app's tracking plan. That left three gaps:

- nothing said when the record is written or whether it may grow, so an app could keep inventing
  non-compliant names and call them legacy;
- the mapping covered the event, not its properties and their values;
- the conventions said that in version 0.x, AREA guarantees nothing: a team adopting AREA read that
  a new version could force it to rename what it sends.

The npm package (ADR 0001) also turns a rename in the registry into a type error in the app's
build, with no way to keep the old name.

## Decision

1. **A legacy list, written once.** When it adopts AREA, the app lists its existing events in
   `.area/legacy.yaml`, versioned with its code. `.area/` is the folder where an app keeps its AREA
   files, the one area-core reads. For each event: the AREA entry it fills (`as`), and the mapping
   of its properties, by name alone, or with `as` and `values` when the values differ too.
2. **Closed at adoption.** The file carries `area_version` and `adopted_at`. From that date, every
   new event follows AREA strictly. One case only adds a line: AREA renames an entry (event,
   property or value) that the app already sends; the old name enters the list.
3. **Scoring.** A legacy event counts as the AREA entry it fills. Naming checks flag it as
   `legacy`, not as an error. A required property it lacks makes the KPIs that need it partial. An
   event outside the list with a non-compliant name is an error.
4. **A guarantee from version 0.x.** An entry may still change from one minor version to the next,
   but AREA never forces an app to rename an event it already sends.
5. **Machine-readable.** The rules and the format of the file are in `registry/naming.yaml`, under
   `legacy_events`.
6. **In the npm package.** `area-framework validate legacy` checks the list against the registry:
   each `as` is an AREA event, each property one of its properties, each mapped value in its closed
   list. `area-framework types` writes the app's types from it: AREA names, minus those a legacy
   event fills, plus the legacy names, with their properties under the names and values the app
   sends. Any other name breaks the build.

## Consequences

- A rename in the registry stays visible in the app's build, and the app chooses: it keeps its
  name by declaring it in its legacy list, or adopts the new one.
- An app cannot send both a legacy event and the AREA event it fills: its types refuse the second,
  so the KPIs never count one action twice.
- An app without a legacy list runs `area-framework types` too, and gets the AREA names only. The
  types the package exported before are unchanged.
- The legacy list is a file of its own, not a section of a larger tracking plan: its history in
  git alone shows that nothing was added after `adopted_at` but renames from AREA. The tooling
  that checks it (area-core) reads that history.
- A new app has no legacy list, or an empty one.
- Renaming a stable entry stays a major version, but no longer breaks an app's history.

## Alternatives not kept

- **Renaming at adoption, with a migration of the history**: costly, and impossible in tools that
  do not rewrite past events.
- **An open list**: every non-compliant name could become legacy, and the conventions would bind
  no one.
- **A `legacy_events` section in a single `area.yaml`**: the file would change with the rest of the
  plan, and its history would no longer prove the list closed.
