# Engagement

> When they are there, do they use the app for what it does best?

Opening an app is not using it. A user can come back every day, take a look and leave without ever doing what the app exists for. Engagement measures real usage: the core action, how often it happens, and the features that matter. The pillar comes from [HEART](https://research.google.com/pubs/archive/36299.pdf), where it measures how involved the user is. AREA refocuses it on the core action, because that is what makes a mobile app valuable.

**Typical business goal:** make the core action a habit, and know which features create value.

## The core action

The core action is **the action that delivers the app's value**, the one the user repeats because they get something out of it. The aha moment relies on it (see [Activation](activation.md#the-aha-moment)).

| App | Core action |
|---|---|
| Running | Record a run |
| Budgeting | Categorize an expense |
| Meditation | Finish a session |
| Note-taking | Create a note |
| E-commerce | Place an order |

Two questions help find it. First: if you ask a user what the app does for them, what do they answer? Then, once the app has data: what do the users who stay do more than the others? The first gives a hypothesis, the second confirms or corrects it.

The core action is an outcome, never navigation: opening the app, displaying a screen or scrolling through a list are not core actions.

An app has a single core action. It can come in several types when they deliver the same value, for example recording a run or following a program. They stay a single event, told apart by the `core_action_type` property. To tell a type of the core action from another action, one question: does a user who only does that action come back for the app's value? If not, it is a step on the path to the aha moment (see [Activation](activation.md#the-aha-moment)) or a feature beyond the core action (`feature_used`). An action done once, or rarely, is not a core action either: the core action is repeated.

Like the aha moment, the core action is defined before the tracking. Retention is measured on it: without a core action, neither pillar can be read.

### Automatic outcomes

An app can produce the outcome for the user, such as a running app that detects runs and records them on its own. Leaving these outcomes out would make a loyal user look inactive. Sending them at each app open would turn retention into a measure of opens. An automatic outcome is therefore a type of the core action only when these three conditions are met:

- **It delivers the value the user set up**: they turned the automation on, or chose its settings.
- **It has its own `core_action_type`**, such as `run_detected`, separate from the types the user completes themselves.
- **It is sent when the user sees new results in the open app**, once for all the results they discover at that moment. Never from the background, never when nothing is new.

A sync, an import, a restore or a migration alone never counts: it moves data, without delivering the value the user came for.

With an automatic type, the core usage rate and core retention are also read by `core_action_type`, to tell the users who complete the core action themselves from those who only come to see its results.

### Where the action starts

`core_action_type` says **what** the user did. It does not say **where they started it**: from the home screen, from their favorites, from a notification. When the app needs that answer, it adds the optional property `action_source` to `core_action_completed`, and to `aha_moment_reached` and `feature_used` with the same meaning. No KPI requires it: it breaks them down.

**By default, its value is the name of the screen where the user started the action**, not the screen that sends the event. In a meditation app, a user picks a session in their favorites and finishes it in the player:

| | Value | What it tells |
|---|---|---|
| **Right** | `action_source: favorites` | Favorites lead to finished sessions |
| **Wrong** | `action_source: player` | Nothing: every session ends in the player, so the value never changes |

- **An action done on the spot**, such as marking a session as done from a list, starts on the current screen: the list, not the screen before it.
- **An action started outside the app's screens** says so: `notification`, `link`, `widget`.
- **An [automatic outcome](#automatic-outcomes)** does not carry the property: the user started it from nowhere, and its `core_action_type` already says that it is automatic.

The app can replace this default with its own closed list, finer or coarser than its screens, written in the tracking plan: `home`, `favorites`, `program`, `search`, `notification`, `link`.

`entry_point` answers another question: what brought the app to the foreground. A user can open the app from its icon, then start a session from their favorites.

## Reference KPI: core usage rate

| | |
|---|---|
| **Definition** | Share of active users of the period who complete the core action at least once |
| **Active users** | Users who emit at least one `app_opened` or one `core_action_completed` in the period |
| **Numerator** | Active users who emit at least one `core_action_completed` in the period |
| **Period** | The week by default, the month for a low-frequency app |
| **Unit** | Distinct users |
| **Volume** | The number of users who completed the core action in the period. A rate that rises while this number falls signals a user base shrinking to its most loyal users |

This KPI answers the pillar's question directly: among those who come, how many really use the app?

| Verdict | Condition |
|---|---|
| **Measurable** | The core action is defined, `core_action_completed` is sent on every completion and from every surface where it happens, `app_opened` is in place, and the Foundations are met |
| **Partial** | The event is sent but the core action it stands for is not written down, it is missing on some surfaces (widget, notification action, share extension…), fires on something other than an outcome (a sync, an import, an automatic outcome sent from the background), or one of the Foundations is incomplete |
| **Not measurable** | No event signals the core action, often because it was never defined, or `app_opened` is not sent |

## Secondary KPIs

| KPI | Definition |
|---|---|
| **Core action frequency** | For each user, the median interval between two days on which they complete the core action. Several actions on the same day count as one day. The KPI is the median of these intervals over active users who have at least two days with a core action in the period: a single day gives no interval |
| **Power user ratio** | Share of active users who complete the core action on at least N days of the period. N is specific to each app: it is set after looking at the actual distribution, then recorded in the tracking plan. Changing it starts a new series, never compared with the previous one |
| **Feature adoption rate** | Share of active users who emit `feature_used` for this feature in the period |
| **Screen reach** | Share of active users who display a given screen in the period, if the app tracks navigation |

## Events

| Event | When | Properties | Required if |
|---|---|---|---|
| `core_action_completed` | On each completion of the core action, the first one included, from every surface where it happens | `core_action_type`. Optional: `action_source` | Always (core) |
| `feature_used` | When the user uses a feature listed in the tracking plan | `feature_name`, and `user_plan` if the app has a paid offer. Optional: `action_source` | The app has features beyond the core action |
| `screen_viewed` | The user displays a screen | `screen_name` | The app analyzes its flows screen by screen |

`screen_viewed` is the AREA name of the screen view. Some tools have their own screen view event, with a reserved name: the layer that sends events can translate `screen_viewed` into that native event, but the tracking plan knows only one name. No reference KPI uses it: AREA measures activity with `app_opened`, not with screen views.

## Properties

| Property | Values |
|---|---|
| `core_action_type` | Type of core action, specific to the app. Same property as on `aha_moment_reached`. An [automatic outcome](#automatic-outcomes) has its own type |
| `action_source` | Where the user started the action: by default, the name of the screen they started it from (see [where the action starts](#where-the-action-starts)). The list is closed and documented in the tracking plan |
| `feature_name` | Name of the feature, specific to the app: `export_pdf`, `set_goal`… The list is closed and documented in the tracking plan |
| `user_plan` | Tier of the offer when the feature is used, if the app has a paid one. It is a copy of the Foundations user property: it keeps the value at the time of use, whereas the user property often shows the current value |
| `screen_name` | Name of the screen, specific to the app. The list is closed and documented in the tracking plan |

## Questions this pillar answers

- Among the users who come, how many use the app for what it does?
- How often does the core action come back?
- Which features are really used, and by whom?
- What share of my users are heavy users?

## Common mistakes

- Measuring engagement in app opens or session length. A user can open the app every day without ever completing the core action.
- Choosing navigation as the core action: displaying a screen, opening a tab.
- Sending `core_action_completed` from a single screen, when the core action also happens from a widget, a notification or a share extension. On mobile, these surfaces count.
- Sending `core_action_completed` for a sync or an import, or for an automatic outcome the user has not seen. The app works, but nobody came back.
- Sending `feature_used` when a screen is displayed. It duplicates `screen_viewed` and does not say whether the feature was used.
- Sending in `action_source` the screen that sends the event instead of the one where the user started the action. A property that always has the same value tells nothing.
- Leaving `feature_name` or `screen_name` open. Without a closed list, each developer invents their own values and the same feature shows up under three names.
- Sending a counter as a property ("Nth core action"). It is computed in the tool.
- Reading the core usage rate without its volume.
- Setting the power user threshold before looking at the distribution.
