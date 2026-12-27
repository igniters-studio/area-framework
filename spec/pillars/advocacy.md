# Advocacy

> Are they ready to recommend it?

A satisfied user is the cheapest growth channel: they recommend the app, share it, help improve it. Advocacy measures this willingness. It takes two forms: **recommending** the app to people around you, and **contributing** to how it evolves by suggesting or voting for features. The pillar takes up the idea of Referral from AARRR, measured where the app can see it.

**Typical business goal:** turn satisfied users into a lever for organic growth and product improvement.

## Measuring the gesture, not its outcome

What follows a recommendation happens outside the app, where it sees nothing. The store review prompt is the best example: the app can trigger it, but it never knows whether the dialog was shown, or whether the user left a rating. The stores may even decide not to show it.

Advocacy therefore measures **what the user does in the app**. The reference KPI counts a single gesture: **the user shares the app itself**, with a link to its store page, an invitation or a referral link. What becomes of the share outside the app is not measured by this pillar.

The other signals are optional and have their own KPIs, depending on what the app contains:

- **Sharing content** recommends the content as much as the app: sharing your run is first about the run.
- **A positive answer or an NPS score** is a declaration. Saying you would recommend an app is not recommending it, and only the users the app asks can answer.
- **A contribution** helps improve the app, but feedback can be a complaint.

| App | How a user shares the app |
|---|---|
| Running | Invites a friend to a challenge, with a link to the app |
| Budgeting | Sends the link to the app to a friend |
| Meditation | Invites someone close to meditate with them, with a link to the app |
| Note-taking | Taps "Share the app" in the settings |
| E-commerce | Refers a friend |

The pillar applies to every app, and every app can measure it: a "Share the app" button that sends the link to the store page is enough, without any referral program. An app that does not let users share it cannot measure this KPI: it is first a gap in the product. Its Minimum Viable Tracking therefore counts `invite_shared` as missing, and adding the button fixes both.

## Reference KPI: recommendation rate

| | |
|---|---|
| **Definition** | Share of activated users who start sharing the app at least once within N days of their aha moment |
| **Cohort** | Activated users: the new users of the period who reach the [aha moment](activation.md#the-aha-moment) within the activation window |
| **Numerator** | Users of the cohort who emit at least one `invite_shared` within N days of their first `aha_moment_reached` |
| **Window N** | 30 days by default. An occasional app can lengthen it. Once chosen, it is recorded in the tracking plan. Changing it starts a new series, never compared with the previous one |
| **Reading point** | When every user of the cohort has had their N days: 37 days after the first launch with the default windows (7 days to activate, then 30) |
| **Unit** | Distinct users |
| **Volume** | The number of activated users of the cohort who started sharing the app in the window |

**Why start from the aha moment?** A user who has not seen the app's value has no reason to recommend it. Counting them would mix two problems: the value not seen, which [Activation](activation.md) measures, and the value seen but not passed on, which this KPI measures. A share started before the aha moment does not count.

**This rate does not cover all recommendation.** It counts the shares that start in the app. Word of mouth, or a share from the store page, stays invisible to the app. A share started and then abandoned also counts: the app does not see what comes next.

It also depends on where the app offers the share: a button hidden in the settings gives a low figure, and a button added after the aha moment will raise it without users having changed. It can therefore only be compared over time with the same places to share and the same `aha_version`. Any change is recorded in the tracking plan. Comparing it from one app to another makes no sense.

| Verdict | Condition |
|---|---|
| **Measurable** | The aha moment is defined and versioned, the app lets users share it, `aha_moment_reached` and `invite_shared` (sent when the share starts) are sent from every surface where they can happen, `app_opened` is in place with `is_first_launch`, and the Foundations are met |
| **Partial** | `aha_moment_reached` is sent but the aha moment it stands for is not written down, one of the two events is missing on some surfaces, `aha_moment_reached` fires on something other than the aha moment, `invite_shared` fires on something other than the start of the share (the invite screen opened, for example), `is_first_launch` or `aha_version` is missing, or one of the Foundations is incomplete |
| **Not measurable** | No event signals the aha moment or the share, the app does not let users share it, or `app_opened` is not sent. Content sharing, a satisfaction question, an NPS, co-creation or the review prompt alone are not enough |

An app without accounts is not penalized: its verdict only states that it counts installs (see [identity](../foundations.md#1-identity) in the Foundations).

## Secondary KPIs

These KPIs complete the reference KPI, and none of them replaces it. Except the first, they depend on what the app contains.

| KPI | Definition |
|---|---|
| **App share rate** | Share of active users who start sharing the app (`invite_shared`) at least once in the month, or in the quarter for a low-frequency app. It covers the long-standing users the reference KPI leaves out |
| **Declared satisfaction** | Share of users asked who answer `satisfaction_prompt_answered` positively, by `trigger_context` |
| **NPS** | Share of scores of 9 and 10 minus share of scores from 0 to 6, on `nps_answered`, if the app measures it |
| **Content share rate** | Share of active users who start at least one content share (`content_shared`) in the period |
| **Contribution rate** | Share of active users who emit at least one `co_creation_contributed` in the period |
| **Contributor retention gap** | Core retention of new users who contribute within their first N days (the activation window), read after those N days and compared with the other new users of the same period. Comparing with everyone who ever contributed would skew the gap: a user who contributes at D25 is by definition still there at D25. It is a correlation: contributors were probably already the most engaged |
| **Review prompt rate** | Share of active users for whom the app called the review prompt in the period, by `trigger_context`. It says whether the app asks at the right moments, without asking too often |

## Events

| Event | When | Properties | Required if |
|---|---|---|---|
| `satisfaction_prompt_answered` | The user answers a satisfaction question asked in the app | `satisfaction_answer`, `trigger_context` | The app asks the question |
| `nps_answered` | The user gives an NPS score | `nps_score`, `trigger_context` | The app measures NPS |
| `review_prompt_triggered` | The app calls the store's review prompt. The store decides whether to show it | `trigger_context` | The app asks for a rating |
| `invite_shared` | The user starts sharing the app itself: a link to the app or its store page, an invitation, their referral link | `share_method` | Expected in every app |
| `content_shared` | The user starts sharing content from the app | `content_type`, `share_method` | The app allows sharing |
| `co_creation_contributed` | The user suggests an idea, votes for a feature or sends feedback | `co_creation_action` | The app includes a co-creation tool |

**When is a share event sent?** When the share starts: the share sheet opens, the link is copied, or the app's own share is sent. The rule is the same on iOS and Android. Platforms and libraries do not all say whether the share went through, or to which target. Counting only the start of the share measures the same thing everywhere: an intent to share, comparable from one platform to another.

**Which event for which share?** It depends on what the user shares:

| The user… | Event |
|---|---|
| Shares the app: a link to its store page, an invitation to join the app, their referral link | `invite_shared` |
| Sends content for someone to see, even when its link carries their referral code | `content_shared` |
| Invites someone to a shared space or a challenge, with a link that also invites them to install the app | `invite_shared`: the link brings the app to someone who may not have it |
| Gives access to a shared space or a challenge in any other way, such as adding a user of the app to a list filled in together | `feature_used`: it is a feature, not a recommendation |
| Exports their own data, such as a backup or an account export, even through the share sheet | None of these: they are retrieving their data, not showing it to someone |

One share sends only one of these events.

## Properties

| Property | Values |
|---|---|
| `satisfaction_answer` | `positive`, `negative` |
| `trigger_context` | The moment chosen by the app: `post_aha_moment`, `post_positive_event`, `day_7`, `day_30` (7 or 30 days after the first launch) |
| `nps_score` | Integer from 0 to 10 |
| `share_method` | The means: `share_sheet` (the system share sheet), `link_copied`, `in_app` (a sharing feature of the app itself) |
| `content_type` | Type of content shared, specific to the app: `run`, `product`, `note`… |
| `co_creation_action` | `feature_requested`, `roadmap_voted`, `feedback_submitted` |

## The review prompt

The satisfaction question and the review prompt are two independent mechanics. **The review prompt is never conditioned on a positive answer.** The [Google Play In-App Review API documentation](https://developer.android.com/guide/playcore/in-app-review) forbids asking the user any question before or during the review prompt, including "Do you like the app?". It also advises against triggering it from a button: the store may show nothing, and the user thinks the app is broken. A "Rate the app" button in the settings should open the app's store page instead.

The app therefore chooses when to ask based on what the user does, for example right after the aha moment, right after a positive moment, or 7 or 30 days after the first launch, and `trigger_context` says which.

## Questions this pillar answers

- Among those who saw the app's value, how many recommend it?
- Are my users satisfied, and at which point of their journey?
- What content do my users share?
- Do my contributors stay longer than the others?
- Does my referral program bring users who activate?

## Referrals

Many apps turn recommendation into an acquisition lever, and reward the referrer with a discount, a free month or points. A good part of this journey happens in the app:

1. The referrer starts an invitation: `invite_shared`, the event the reference KPI counts.
2. The referred user opens the app from a referral link: `referral_link_opened`. The link often leads first to a web page that presents the offer. The app does not see this page: the event is sent when the app opens.
3. The referral is attached to the referred user's account: `referral_code_applied`. The code, typed by the referred user or carried by the link, identifies the referrer, which links the two users.
4. The referred user reaches the aha moment, or not: `aha_moment_reached`, read on referred users.
5. The app rewards the referrer: `reward_received`.

Opening the link and attaching the referral are two separate steps: a referred user can open the link, see the offer, and never go further. A referral link sends `referral_link_opened` instead of `deep_link_opened`, so the same open is not counted twice.

A code typed by hand can be measured without any attribution tool. A referral link, on the other hand, must survive the app install: it needs a deferred link, provided by an attribution tool or a link service.

| Event | When | Properties | Required if |
|---|---|---|---|
| `referral_link_opened` | The app opens from a referral link, directly or after an install through a deferred link | | The app has referral links |
| `referral_code_applied` | The referral is attached to the referred user's account, through a code typed or carried by the link | `referral_source` | The app has a referral program, by code or by link |
| `reward_received` | The user receives a reward from the app | `reward_reason`, `reward_type` | The app rewards its users |

| Property | Values |
|---|---|
| `referral_source` | `code` (typed by the referred user), `link` (carried by the referral link) |
| `reward_reason` | `referral`, `contribution`, `other` |
| `reward_type` | `discount`, `free_period`, `credit`, `points` |

`reward_received` is generic on purpose: it also covers rewards granted for a contribution, such as an idea added to the roadmap. It never sends an amount, since revenue is out of scope. It can be sent by the server, when the server grants the reward.

| KPI | Definition |
|---|---|
| **Referral link conversion** | Share of users who emit `referral_link_opened` and then `referral_code_applied` within the following 30 days, read at D7 and D30 counted from `referral_link_opened`. The gap between D7 and D30 says whether a reminder to the referred user is worth it |
| **Referred users per referrer** | Number of users whose referral is attached to their account (`referral_code_applied`), over the number of users who started sharing the app at least once (`invite_shared`), on the same rolling 30-day window. Indicative: a share and the code that follows may fall in two windows, a share without a referral code or link counts too, which lowers the figure, and a code carried by shared content (`content_shared`) counts the referred user without their referrer, which raises it |
| **Activation of referred users** | Activation rate of referred users, compared with that of the other new users of the same period. As always, it is a correlation: a referred user often arrives with a recommendation that already motivates them |
| **Rewarded referrers** | Number of distinct referrers who receive a reward for a referral in the period |

Still out of the app's reach: linking an install to an invitation when the referred user applies no code and opens no link. That is the job of attribution tools.

## Common mistakes

- Conditioning the review prompt on a positive answer to a satisfaction question. Google Play forbids it.
- Triggering the review prompt from a button.
- Presenting `review_prompt_triggered` as a rating obtained. The app never knows whether the user left a rating.
- Counting a visit to the roadmap or the changelog as a contribution. It is reading.
- Sending the free-text comment of an NPS or a feedback as a property. It is free text, which the conventions forbid.
- Presenting the recommendation rate as all the recommendation the app gets. It only counts the shares that start in the app.
- Comparing the recommendation rate after adding or moving a share button, or after changing the definition of the aha moment.
- Sending `content_shared` for a data export, or for access to a shared space in the app.
- Reading `referral_link_opened` as a number of installs that came from referrals. It counts opens from a link; installs belong to attribution.
- Granting a reward without an event: you can then never know how many referrers the program actually rewarded.
- Sending the amount of a reward as a property. The type is enough, the amount belongs to revenue.
