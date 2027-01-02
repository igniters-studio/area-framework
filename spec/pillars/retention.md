# Retention

> Do they come back to do what the app exists for?

Retention is the most honest signal of an app's value. Thousands of installs are worth nothing if nobody comes back the following week. In AREA, coming back does not mean reopening the app: a user is retained when they come back to complete the core action (see [the core action](engagement.md#the-core-action)).

**Typical business goal:** bring users back, for a long time, for what the app gives them.

## Coming back means doing the core action again

| App | A retained user… |
|---|---|
| Running | …records a new run |
| Budgeting | …categorizes new expenses |
| Meditation | …finishes a new session |
| Note-taking | …creates a new note |
| E-commerce | …places a new order |

Measuring retention on app opens inflates it: a notification opened out of habit would count as a return. Measuring it on the core action keeps only the returns that have value.

When the app produces the outcome on its own, seeing new results in the open app counts as a return, under the conditions set in [automatic outcomes](engagement.md#automatic-outcomes). Core retention is then also read by `core_action_type`: a curve held up by automatic results alone does not say the same thing as a curve of users who complete the core action themselves.

## Reference KPI: core retention

| | |
|---|---|
| **Definition** | Share of a cohort's new users who complete the core action N days after their first launch |
| **Cohort** | New users of the period: their `app_opened` with `is_first_launch` falls in the period |
| **Return** | At least one `core_action_completed` on day N after the first launch |
| **Reading points** | D1, D7 and D30 |
| **Calculation** | Classic retention: the user counts on day N if they come back that day, as in market benchmarks. A day is 24 hours from the first launch |
| **Unit** | Distinct users |
| **Volume** | The number of users retained at each reading point |

Day-by-day retention also measures frequency: an app used once a week looks bad at D1, even if all its users come back. **For a low-frequency app**, retention is therefore read by window rather than by day: week 1, week 4, month 3, with the user counting if they come back at least once in the window. The choice between day and window is made once, based on the app's usage cycle, and is recorded in the tracking plan.

| Verdict | Condition |
|---|---|
| **Measurable** | The core action is defined, `core_action_completed` is sent from all its surfaces (app screen, widget, notification…), `app_opened` is in place with `is_first_launch`, and the Foundations are met |
| **Partial** | `core_action_completed` is sent but the core action it stands for is not written down, it is missing on some surfaces or fires on something other than an outcome (a sync, an import, an automatic outcome sent from the background), `is_first_launch` is missing, or one of the Foundations is incomplete |
| **Not measurable** | No event signals the core action, so that retention can only be measured on app opens, or `app_opened` is not sent |

An app without accounts is not penalized: its verdict only states that retention counts installs, and that it is underestimated with each reinstall.

## Activated and non-activated users

A single curve says little. Splitting it in two says where to look.

| Cohort | Starting point | Who | Return |
|---|---|---|---|
| **Activated** | The first launch | New users who reach the aha moment within the activation window | `core_action_completed` |
| **Non-activated** | The first launch | The other new users of the same period | `core_action_completed` |

Both cohorts start on the same day, and retention is read after the activation window closes: at D7 and D30 for a 7-day window. Comparing activated users with all users, or starting their curve at the aha moment, would give a gap that partly comes from the calculation itself.

| What you see | What it suggests | Hypothesis to test first |
|---|---|---|
| Activated users stay much more than non-activated users | The value they saw seems to matter for coming back | Bring more users to the aha moment, then check that the whole cohort's retention follows |
| Both curves are low and close | Even those who saw the value do not come back | The problem is probably in the value itself, more than in the path to it |

**This gap is a correlation, not a cause.** Users who reach the aha moment are also, on average, the most motivated at the start. Part of their better retention was theirs before they even opened the app. The gap says where to look, it does not promise a gain: "10% more activated users" will not necessarily give 10% more retention. Only an experiment proves it: a change tested against a control group or, failing that, a rise in the activation rate followed by a rise in the retention of the whole cohort.

**Market benchmarks do not measure the same thing.** They count the users who open the app on day N, over installs. To compare with them, AREA computes an open retention (see [the secondary KPIs](#secondary-kpis)). Core retention is always lower, since a return without a core action does not count: comparing it with benchmarks would cause needless worry. Conversely, comparing the activated cohort, which is higher by construction, would give false comfort.

## Current users

Core retention follows new users from their first launch. An app that has been live for two years mostly lives on the others: those who have been using it for a while. They can lapse while the cohorts of new users stay stable, and no curve of new users shows it.

**A current user** completed the core action in the previous period, and had entered the app before it. The new users of the previous period are left out: core retention already follows them, and an acquisition campaign must not move this KPI.

Two consecutive periods are compared, the week by default, the month for a low-frequency app. It is the same period as the [core usage rate](engagement.md#reference-kpi-core-usage-rate).

| The user is… | Previous period | This period |
|---|---|---|
| **current, and stays** | completed the core action | completes it again |
| **current, and lapses** | completed the core action | does not complete it |
| **returned** | did not complete it, but had done so before | completes it again |

**Current user retention** is the share of those who stay. In a running app, out of 1,000 current users, who therefore recorded a run last week, 620 record one this week: 62%. The other 380 lapsed. **Returned users** are counted separately.

| What you see | What it suggests | Hypothesis to test first |
|---|---|---|
| Current users lapse, the core retention of new users is stable | The app appeals at first, then wears off | Look at what changed for them: a recent version, a removed feature, content that is no longer renewed |
| Current users stay, the core retention of new users is low | The base is solid, the losses are at the entrance | Work on the path to the aha moment (see [Activation](activation.md#the-aha-moment)) |
| Many users lapse, and almost as many return | The period may be too short for the rhythm of the app | Read by month rather than by week |

**Three limits to know:**

- **An app that adopts AREA** waits two full periods after the switch before the first reading. If a legacy event already played the role of `core_action_completed`, its history counts to spot returned users. Otherwise, their number is underestimated at first.
- **An app without accounts** sees a reinstall as a new user. Someone who reinstalls counts as lapsed, never as returned.
- **No two periods are alike.** A holiday week can lower the KPI through no fault of the app. Look at the trend over several periods, not at a single point.

## Secondary KPIs

| KPI | Definition |
|---|---|
| **Open retention** | Share of the cohort that emits at least one `app_opened` on day N. This is the figure to compare with market benchmarks, with two known gaps: the cohort does not count installs that were never opened, and it only contains the users who accepted measurement (see [consent](../foundations.md#3-consent)) |
| **Core retention of activated and non-activated users** | The core retention of both cohorts, read after the activation window closes (D7 and D30 for the default window) |
| **Current user retention** | Share of current users who complete the core action again in the period: they had completed it in the previous period and had entered the app before it. Read with the number of users who stay |
| **Returned users** | Number of users who complete the core action in the period, had not in the previous one, and had already done so before |
| **Returns by channel** | Split of the `app_opened` that are not a first launch, by `entry_point`: the icon, a widget or a shortcut, a notification, a link. A growing share of opens from the icon suggests the app is becoming a habit, with no need for reminders |

## Events

Retention is measured with the core events: `app_opened`, `aha_moment_reached` and `core_action_completed`. The events specific to this pillar say which notification or which link brought the user back, when `entry_point` only says it was a notification or a link.

| Event | When | Properties | Required if |
|---|---|---|---|
| `notification_opened` | The user taps a notification from the app, whether it opens the app or the app is already in the foreground | `notification_type`, `delivery_type`. Optional: `notification_name` | The app sends notifications |
| `deep_link_opened` | The app opens from an external link. A referral link sends [`referral_link_opened`](advocacy.md#referrals) instead | `link_source` | Links given out outside the app open it: a website, an email, a social post, a QR code |

**A URL scheme alone is not an incoming link.** Some frameworks require one, and the app also uses it for its own needs, such as the return from a sign-in page. The event becomes required when the app gives out links that open it.

## Properties

| Property | Values |
|---|---|
| `notification_type` | `reminder`, `re_engagement`, `streak_reminder`, `social`, `promotional`, `content_update`, `transactional`. The server or the code that creates the notification puts this value in it, so that the app can read it when the notification is opened |
| `notification_name` | Which notification it is, specific to the app, when several share the same `notification_type`: `followed_author` and `breaking_news` are both `content_update`. Set in the notification like `notification_type`. The list is closed and documented in the tracking plan. Never the title of the notification, nor a name or an identifier taken from its content, such as the author's |
| `delivery_type` | `local` (scheduled on the device), `push` (sent by a server) |
| `link_source` | `email`, `social`, `qr_code`, `other`. No `push` value: a notification that opens a link sends `notification_opened`, so the same return is not counted twice. No `referral` value either: a referral link sends `referral_link_opened` |

## Questions this pillar answers

- What share of my users comes back at D1, D7, D30, and which ones?
- Do activated users come back more than the others?
- Do my current users stay? How many returned after an absence?
- Through which channels do they come back?
- What share of returns goes through a notification? To know whether a notification really brings users back, you need a control group that does not receive it.

## Common mistakes

- Steering retention on app opens or on sessions. Open retention is for comparing with the market, not for deciding.
- Reading a single curve, without separating activated and non-activated users.
- Following only new users. A base of current users that erodes shows in none of their curves.
- Comparing activated users with all users, or starting their curve at the aha moment.
- Comparing core retention, or the activated cohort, with market benchmarks, which count app opens since install.
- Reading the retention of a low-frequency app day by day.
- Presenting the gap between activated and non-activated users as a guaranteed gain.
- Reading D30 retention on a cohort that entered less than 30 days ago.
- Putting the app's own values in `notification_type`. Its list is closed: what sets two notifications apart goes in `notification_name`.
- Counting sessions when tools do not measure them the same way from one app to another. Depending on the tool, sessions are captured automatically, configurable or absent.
