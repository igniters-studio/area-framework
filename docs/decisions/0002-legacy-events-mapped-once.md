# 0002. Legacy events are mapped once

- Status: accepted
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
   `area.legacy.yaml`, at the root of its repo and versioned with it. For each event: the AREA
   entry it fills (`as`), and the mapping of its properties, by name alone, or with `as` and
   `values` when the values differ too.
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

## Consequences

- A rename in the registry stays visible in the app's build, and the app chooses: it keeps its
  name by declaring it in its legacy list, or adopts the new one. The package's types read the
  legacy list in a later change; until then, the list is a rule of the spec.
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
