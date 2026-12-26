# 0003. Own events in the legacy list

- Status: accepted
- Date: 2026-12-26
- Amends: [0002](0002-legacy-events-mapped-once.md)

## Context

AREA guarantees that it never forces an app to rename an event it already sends. The legacy list of
decision 0002 keeps that promise only for an event that fills an AREA event: each entry requires
`as`.

An app also sends events of its own, which answer its own questions and play no AREA role. When
their name does not follow the conventions, or when one of their properties does not (a boolean
without `is_` or `has_`, for example), they could neither enter the list nor pass the naming checks.
The app had two ways out, renaming them or removing them, and both cut them off from their history.

## Decision

1. **An explicit mark.** An event the app already sent at adoption and that fills no AREA event
   enters the list as `<app event>: { own: true }`. `own` only takes the value `true`, and excludes
   `as`. An entry with neither, or with both, is an error.
2. **The whole event keeps its names.** The entry has no `properties`: there is nothing to map them
   to. An event whose name is compliant enters the list when one of its properties is not.
3. **Scoring.** Naming checks flag it as `legacy`, its properties included. It fills no AREA event,
   counts in no KPI and replaces no AREA event.
4. **In the npm package.** `validateLegacy()` accepts the mark. `legacyTypes()` adds the event to
   `AppEventName`; its properties accept any name and any value, since the registry does not know
   them. A list without own events gives the same types as before.
5. **Lists closed before 0.5.0.** They could not hold own events. When the app moves to 0.5.0 or
   later, it may add once the ones it already sent before `adopted_at`. The date does not change. The
   history of the code shows that they were sent before it.
6. **An event whose meaning is wrong** no longer has to disappear: the app sends the AREA event, and
   may keep its own next to it, as an own event. Only an event that carries the name of an AREA event
   with another meaning changes name.

The rest of decision 0002 stands: the list is written once, closes at `adopted_at`, and every new
event follows AREA strictly.

## Consequences

- An existing app can adopt AREA without renaming or removing any event, except one that carries the
  name of an AREA event with another meaning.
- The list only covers names. The rules on personal data and consent apply to own events too.
- An event marked `own` by mistake, while it plays an AREA role, leaves its KPI not measurable. The
  tooling that proposes a list has to look for the role first.
- A property added later to an own event follows AREA, but the list does not name the properties the
  event had at adoption: the history of the code shows them, not the list.
- Code that reads the `as` of an entry has to handle its absence: the type `LegacyEvent` is now a
  union of the two forms.

## Alternatives not kept

- **An entry without `as`**: a forgotten `as` would silently take an event out of the KPIs.
- **Listing the properties of an own event**: more to write for each event, for a check that the
  history of the code already allows.
- **Lowering naming errors to warnings for every existing app**: nothing would tell an event sent
  before adoption from a new one, and the conventions would bind no one.
