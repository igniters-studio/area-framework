# Changelog

All notable changes to AREA are recorded in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and AREA follows
[semantic versioning](https://semver.org/).

## [Unreleased]

### Added

- **Current users** (Retention, Minimum Viable Tracking): two secondary KPIs follow the users core
  retention leaves out. `current_user_retention` is the share of those who completed the core action in
  the previous period, and had entered the app before it, who complete it again. `returned_users`
  counts those who come back to it after at least one period without. Both are read by week, or by
  month for a low-frequency app. No new event, no reference KPI and no verdict changes.

### Changed

- **area-core is available** (README, home page of the website): both still announced it as in the works.
  The README now presents it under Tooling, with a link to its getting started guide, and the
  developer card of the home page links to that guide instead of this repo.

## [0.6.0] - 2026-12-30

### Added

- **`action_source`** (Engagement, Activation, Minimum Viable Tracking): an optional property that says
  where the user started the action, on `core_action_completed`, `aha_moment_reached` and
  `feature_used`. By default, the name of the screen they started it from, never the screen that sends
  the event. The app may write its own closed list in its tracking plan. An automatic outcome does not
  carry it.
- **`notification_name`** (Retention): an optional property that says which notification was opened, when
  several share the same `notification_type`. The app writes its closed list in its tracking plan.
  `notification_type` stays required, with its closed list.
- **`query_id`** (conventions) joins the forbidden prefixes of event names. GA4 reserves it for web
  streams.

Neither property changes a KPI or a verdict. The verdicts that do change are listed below.

### Changed

- **Incoming links** (Retention): the mechanic is present when links given out outside the app open it. A
  URL scheme alone, which some frameworks require, no longer makes `deep_link_opened` required.
- **`app_opened`** (Minimum Viable Tracking): the page now says that the system starting the app in the
  background is not an opening.
- **`onboarding_started`** (Activation): the common mistakes now include sending it each time the first
  screen is displayed, or for a user who signs in from it.
- **Verdicts of the four reference KPIs**: partial when the event is sent but the aha moment or the core
  action it stands for is not written down; not measurable when `app_opened` is not sent. The activation
  and recommendation rates are also partial without `aha_version`, or when `aha_moment_reached` fires on
  something other than the aha moment. The calculation already needed all this.
- **`onboarding_step_completed`** (Activation): sent when the user moves on from a step, whether they
  completed it or skipped it. `onboarding_completed` is sent when they reach the end, skipped steps
  included.
- **`environment`** (Foundations) is not needed when each environment sends to its own project.
- **`referral_code_applied`** (Advocacy): the condition now says that the referral can come by code or by
  link, as its definition does.
- **Principle 6** (Manifesto) now allows the events that only a server knows about, such as
  `reward_received`.
- **The pillars' questions** in the registry now use the words of the pages.
- **README**: the link to the other language sits right under the title, in English and in French.

## [0.5.0] - 2026-12-26

### Added

- **Own events in the legacy list** (conventions, Minimum Viable Tracking, npm package): an event the
  app already sent when it adopted AREA, and that fills no AREA event, now enters `.area/legacy.yaml`
  with `own: true`. It keeps its name and its properties, naming checks flag it as `legacy`, and it
  counts in no AREA KPI. Until now, such an event with a non-compliant name or property had to be
  renamed or removed, against AREA's own guarantee. A list closed under an earlier version may add
  these events once, when the app moves to 0.5.0. Existing lists stay valid and give the same types.
- **Automatic outcomes** (Engagement, Retention): when the app produces the outcome of the core action
  on its own, it counts only if it delivers the value the user set up, has its own
  `core_action_type`, and is sent when the user sees new results in the open app. A sync, an import, a
  restore or a migration alone never counts. The core usage rate and core retention are then also
  read by type.

### Changed

- **An event whose meaning is wrong** (conventions) no longer has to disappear: the app sends the AREA
  event, and may keep its own next to it, as an own event. Only an event that carries the name of an
  AREA event with another meaning changes name.
- **Verdicts of the core usage rate and of core retention**: partial when `core_action_completed` is
  sent for a sync, an import, or an automatic outcome from the background.
- **Type `LegacyEvent`** (npm package, breaking): it is now either an entry with `as` or an entry with
  `own: true`. Code that reads `as` has to handle its absence.

## [0.4.1] - 2026-12-19

### Fixed

- **An app that does not let users share it** (Advocacy): its Minimum Viable Tracking counts
  `invite_shared` as missing, since AREA expects sharing the app in every app. The page said the
  opposite, "not a missing event". Adding a "Share the app" button that sends the event fixes both
  the KPI and the score.

## [0.4.0] - 2026-12-19

### Added

- **Sharing the app is expected in every app** (Minimum Viable Tracking, Advocacy): a "Share the
  app" button that sends the link to the store page is enough to measure Advocacy, without any
  referral program. It sends `invite_shared`, whose definition now names this case. The three core
  events do not change.
- **Which event for which share** (Advocacy): sharing the app sends `invite_shared`; content sent
  for someone to see sends `content_shared`, even when its link carries a referral code. Inviting
  someone to a shared space or a challenge sends `invite_shared` when the link also invites them to
  install the app; otherwise it is a feature (`feature_used`). Exporting one's own data is none of
  these.
- **App share rate** (`app_share_rate`, Advocacy): share of active users who share the app in the
  month. It covers the long-standing users the recommendation rate leaves out.
- **Link previews** (website): a link to the site shared on Teams, Slack or LinkedIn now shows an
  image, with the title and description of the page, in French and in English.

### Changed

- **The reference KPI of Advocacy is now the recommendation rate** (breaking): `recommendation_rate`
  replaces `advocacy_intent_rate`. It counts one gesture, the user sharing the app itself
  (`invite_shared`), among activated users, within N days of their aha moment (30 by default, longer
  for an occasional app). Positive satisfaction answers and NPS scores of 9 or 10 leave it and keep
  their own KPIs. An app that only has a satisfaction question or an NPS goes from measurable to not
  measurable until it lets users share it. No event is renamed. An app that already read the former
  KPI starts a new series.
- **Verdicts of Advocacy** aligned with the other pillars: they now also require the aha moment,
  `app_opened` with `is_first_launch` and the Foundations.
- **The share rate becomes the content share rate** (breaking): `content_share_rate` replaces
  `share_rate`, with the same calculation.
- **Referred users per referrer** (Advocacy): its definition now says what skews it: a share of the
  app without a referral code or link lowers the figure, and a code carried by shared content raises
  it.
- **Example of a typical app** (Minimum Viable Tracking): it now has a "Share the app" button, and
  thirteen events.
- **Home page of the website, reorganized** around one idea: a figure is only worth what it counts.
  It first says what AREA is, then why an app's usage is its most underused growth lever, then
  shows a retention KPI that counts app opens instead of the core action, three other common traps
  (the end of onboarding taken for activation, a renamed event, test data mixed with real users)
  and the three questions to ask a KPI: validity, quality, readability. The goal, question, KPI and
  event chain becomes a section of its own, each pillar shows several of its questions and KPIs,
  with the number of KPIs read from the registry, and the comparison with AARRR and HEART moves
  to the end. The motion of the page is kept, and still respects reduced motion.
- **README introduction and header image** aligned with the new home page: what AREA is first, then
  the retention example and the three questions to ask a KPI. The image shows the goal and the
  questions of each pillar, no longer a single figure.

### Removed

- **Referral rate** (`referral_rate`, breaking): it was calculated exactly like the new app share
  rate. The other referral KPIs stay.

## [0.3.1] - 2026-12-04

### Changed

- **One core action, one aha moment** (Engagement, Activation): an app has a single core action,
  which can come in several types when they deliver the same value, told apart by
  `core_action_type`. A question tells a type from another action: does a user who only does that
  action come back for the app's value? If not, it is a step towards the aha moment or a feature.
  The app no longer keeps one event per type: that contradicted the legacy list, which maps one
  existing event to each AREA event. An app has a single aha moment, of any type of core action or
  of one in particular.

### Fixed

- **Example of a legacy list** (Minimum Viable Tracking "Adopting AREA in an existing app", README
  of the npm package): `entry_point` is a property of `app_opened`, not of
  `core_action_completed`. The example now maps it on a second legacy event that fills
  `app_opened`, and `area-framework validate legacy` accepts it. A test checks every example of a
  legacy list in the repo's Markdown against the registry.

## [0.3.0] - 2026-12-02

### Changed

- **Home page of the website, rewritten**: a hero on why usage matters (what to track and why),
  each pillar's typical goal on its card, Advocacy stated as readable only with a satisfaction
  question, an NPS or an invitation, the goal-to-event chain framed as Goal-Question-Metric with an
  illustrative retention chart, Minimum Viable Tracking with its three required core events and
  mechanics explained, six steps that end on checking each KPI is measurable, a short introduction
  to AARRR and HEART, practices to avoid and the AREA way marked as such, colors of the pillars
  throughout, and scroll reveals that respect reduced motion.
- **French**: "deeplink" instead of "lien profond" (manifesto, home page).
- **README and header image, aligned with the home page** (both languages): the same promise, the
  Goal-Question-Metric framing, each pillar's typical goal, Advocacy readable only with its
  mechanics, the six steps, Minimum Viable Tracking with its three required core events, the
  origin story's new opening and signature. In French, « La suite » replaces « Ce qui vient
  ensuite ».
- **Call to action of the home page**: titled "Open source and versioned". The developer card no
  longer offers llms.txt, a prompt for a coding agent or a link to the registry; it announces
  area-core, the tooling in the works. The studio card links to how AREA is versioned instead of the
  registry, and ends on the promise that a new version never forces a rename of an event already
  sent. llms.txt stays online.
- **Versions in 0.x**: "AREA guarantees nothing" becomes a guarantee that holds from now on: an
  entry may still change from one minor version to the next, but AREA never forces an app to
  rename an event it already sends (conventions, `naming.yaml`, README).
- **README, npm package**: a rename in the registry is flagged in the app's build, and the app keeps
  its name by declaring it in its legacy list, or adopts the new one.

### Added

- **Legacy list, written once and closed at adoption**: an app that adopts AREA lists its existing
  events once in `.area/legacy.yaml` (`area_version`, `adopted_at`, and for each event the AREA
  entry it fills and the mapping of its properties and values). Every new event then follows AREA;
  only a rename by AREA of an entry the app sends adds a line. A legacy event counts as the entry
  it fills, naming checks flag it as `legacy`, and a missing required property makes its KPIs
  partial (conventions "Renaming and evolving", Minimum Viable Tracking "Adopting AREA in an
  existing app", `legacy_events` in `naming.yaml`, decision record 0002).
- **Legacy list in the npm package**: `area-framework validate legacy` checks `.area/legacy.yaml`
  against the registry, and `area-framework types` writes the app's types from it (AREA names,
  minus those a legacy event fills, plus the legacy names with their properties and values). An
  app without a list gets the AREA names only; the types exported before are unchanged.
- **npm package `area-framework`**: the registry as JSON and TypeScript types generated from it
  (events, properties and their closed lists, KPIs), with the registry validator, now in TypeScript
  (`npx area-framework validate`) and run on every pull request. It replaces
  `scripts/validate_registry.py`.
- **AREA logo**: an A made of four triangles, one per pillar (Activation and Advocacy at the base,
  Engagement at the core, Retention at the summit). It sits before the wordmark in the website
  header and is the site's favicon (SVG, ICO and Apple touch icon).

## [0.2.0] - 2026-11-26

### Changed

- **Tooling teaser** (README in both languages, home page of the website): the coming tooling is
  area-core, an open-source toolkit, under Apache 2.0, that applies AREA to an app's repo with the
  developer's own coding agent: deterministic checks, audit and fix-recommendation skills, and the
  MCP server. It starts with React Native and Expo apps; native iOS, native Android and Flutter
  follow. The framework itself depends on no stack. The presentation of AREA names no other product.
- **"Core" keeps one meaning** (README, manifesto, home page): the three core events of Minimum
  Viable Tracking. The whole set of shared KPIs and events is now the "common base".
- **Home page**: a promise-led hero, a card for studios and agencies, founders named with product
  teams, a note on when Advocacy can be read, "Generic" instead of "No" for AARRR and HEART on
  mobile, and a developer prompt that asks for the core action and the aha moment before
  implementing.

### Removed

- **The paywall is no longer part of the four pillars** (breaking): not every app has a paid
  offer. The `paywall` mechanic, the events `paywall_shown`, `trial_started` and
  `purchase_completed`, the properties `paywall_trigger` and `purchase_type`, and the
  `paywall_conversion_rate` KPI leave the registry and the Activation pillar. Purchase decisions
  will come back with the cross-cutting dimension of a later version. `user_plan` and `is_trial`
  stay in the Foundations. The Activation page keeps how a paywall placed before the aha moment
  weighs on activation.

### Added

- **Contributing guide** (`CONTRIBUTING.md`, `CONTRIBUTING.fr.md`), with what helps most and notes
  per stack for native iOS, native Android and Flutter.
- **Discussion forms** for the App feedback, Proposals and Q&A categories. Contributions now go
  through the repo's Discussions; issues are closed and pull requests are open to collaborators
  only.

## [0.1.0] - 2026-11-20

First public version of AREA. Every registry entry is in `development`.

### Added

- **Manifesto**: why AREA starts from business goals rather than from events.
- **Conventions**: naming of events and properties, verb vocabulary, reserved names, stability and
  versions.
- **Foundations**: identity, common properties, consent, separation of test data.
- **Four pillars**, each with its reference KPI, its volume and its verdicts (measurable, partial,
  not measurable):
  - Activation: activation rate;
  - Retention: core retention;
  - Engagement: core usage rate;
  - Advocacy: advocacy intent rate.
- **Minimum Viable Tracking** in three layers: the Foundations, a core of three events
  (`app_opened`, `aha_moment_reached`, `core_action_completed`), and the events attached to the
  app's mechanics.
- **YAML registry** (`registry/`): naming, pillars, mechanics, properties, events and KPIs, in
  machine-readable form.
- **Validation script** for the registry (`scripts/validate_registry.py`).
- **Benchmarks** (`references/`), outside the spec.
- **Website** (`site/`): the spec in both languages, with a home page and `llms.txt`, built as a
  static export from the repo's Markdown and registry, published on GitHub Pages.
- **Two languages**: English, the reference version, and a French translation (`spec/fr/`,
  `references/fr/`, `README.fr.md`).
