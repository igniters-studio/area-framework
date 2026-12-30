import type { Dictionary } from "./fr";

const WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];

/** A count in letters; `capital` for the start of a sentence. */
function spell(count: number, capital = false): string {
  const word = WORDS[count] ?? String(count);
  return capital ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}

/**
 * Home page copy, English: the reference version of AREA. The wording comes from the spec
 * (README.md, spec/manifesto.md, spec/mvt.md and the pillar pages); where the design said it
 * differently, the spec wins.
 */
export const en: Dictionary = {
  meta: {
    title: "AREA Framework",
    description:
      "The open-source framework for measuring how a mobile app is used: from the team's goals to questions, KPIs and events.",
  },
  nav: {
    label: "Main navigation",
    why: "Why AREA",
    pillars: "The four pillars",
    apply: "Apply",
    compare: "Compare",
    docs: "Spec",
    github: "GitHub",
  },
  hero: {
    title: "The framework for measuring how a mobile app is used.",
    lead: "AREA starts from the team's goals. From them come the questions to ask, the KPIs that answer them, and the actions the app has to record to compute them: the events. One base shared by every mobile app, which each app completes with its own questions.",
    primary: "Discover the four pillars",
    secondary: "View on GitHub",
    release: "See what's new",
    audience: "For product teams, studios and developers. Free, open source, no tool to install.",
    panelTitle: "Four pillars, each with its goal and its questions",
    pillars: {
      activation: {
        goal: "Bring new users to the app's value",
        questions: "How many get there? How fast?",
      },
      retention: {
        goal: "Bring them back, for a long time",
        questions: "How many come back? Who? Through which channels?",
      },
      engagement: {
        goal: "Make the app a habit",
        questions: "How often do they use it? Which features?",
      },
      advocacy: {
        goal: "Turn satisfied users into a growth lever",
        questions: "Are they satisfied? Ready to recommend the app?",
      },
    },
    stream: {
      title: "The events of a running app",
      note: "Made-up example",
      firstLaunch: "first launch",
      steps: "3 steps",
      day1: "D1",
      day3: "D3",
    },
  },
  conviction: {
    title: "An app's usage is its",
    highlight: "most underused growth lever.",
    lead: "Measured well, it tells you whether a feature works, what users really do and where they drop off. You still need to know what to track, and why, from the start. That is the stance AREA takes.",
    points: [
      {
        title: "Start from the business, not the screens",
        text: "The tracking plan follows the team's goals, not the app's screen tree.",
      },
      {
        title: "Get the events right before the KPIs",
        text: "A KPI is only as good as the events that compute it. Its quality is decided in the tracking plan, not in the dashboard.",
      },
      {
        title: "Make it a decision tool",
        text: "Tracking is designed before the first line of code and lives with the app. It is not added at the end, feature by feature.",
      },
    ],
  },
  why: {
    title: "Why AREA? Because one figure can hide two realities.",
    text: [
      "A running app shows 41% retention at D7: seven days after installing it, four new users in ten are still there.",
      "But this KPI counts app opens, not runs. Fewer than half of them went for another run.",
    ],
    answer:
      "With AREA, retention only counts the users who repeat the action the app exists for: here, running. It shows 17%.",
    example: {
      title: "A running app",
      note: "Illustrative figures",
      decisionLabel: "The decision",
      decision: "“People are coming back. Let's double the acquisition budget.”",
      kpiLabel: "The KPI behind it",
      kpi: "Retention at D7",
      value: "41%",
      countLabel: "What it really counts",
      countLead: "Out of 100 new users, on day seven:",
      dots: "One hundred dots: 17 filled, 24 outlined, 59 dimmed",
      core: "went for another run",
      opened: "only reopened the app",
      lost: "did not come back",
    },
    trapsTitle: "Three other common traps on mobile",
    withArea: "With AREA:",
    traps: {
      onboarding: {
        label: "Activation",
        value: "78%",
        kpi: "activation rate",
        read: "“The onboarding works.”",
        real: "No: they got through the screens, but only 31% started a run.",
        counted: "31% ran",
        extra: "47% did not run",
        area: "activation is read on the aha moment, when the user sees the app's value.",
      },
      renamed: {
        label: "Engagement",
        value: "−38%",
        kpi: "runs in a month",
        read: "“Users are dropping off.”",
        real: "No: version 2.4 renamed the event, and the KPI still follows the old name.",
        notCounted: "run_saved, not counted",
        chart:
          "The workout_saved curve stops at version 2.4, and the run_saved curve takes over at the same level",
        area: "an event already sent keeps its name.",
      },
      testData: {
        label: "Activation at launch",
        value: "62%",
        kpi: "activation rate, over 50 installs",
        read: "“The launch is taking off.”",
        real: "Not yet: 20 of these installs are the team's own. Without them, 37%.",
        counted: "11 real users",
        extra: "20 test accounts",
        area: "test data is kept apart.",
      },
    },
    checksTitle: "Three questions before you trust a KPI.",
    checksLead:
      "In these four examples, the calculation is right. It is the events, or what they are made to say, that mislead.",
    checks: [
      {
        name: "Validity",
        question: "Does the KPI answer the question?",
        text: "It counts an outcome, not an app open or a screen passed.",
      },
      {
        name: "Quality",
        question: "Are its events sent properly?",
        text: "They are sent from everywhere the action happens, keep their name and leave test data out.",
      },
      {
        name: "Readability",
        question: "Do you know what you can conclude from it?",
        text: "Each reference KPI is read with its volume and a verdict: measurable, partial or not measurable.",
      },
    ],
    limit: "AREA does not check every value the app sends. It gives you KPIs whose meaning you know.",
  },
  chain: {
    title: "Goal, KPI, event: it\u00a0all holds together.",
    lead: "An event is an action the app records. In AREA, there is no event without a KPI, and no KPI without a question. One goal opens several questions, and the same event serves several KPIs.",
    down: "The plan is designed from the goal down to the event",
    up: "The result is read from the event back up to the goal",
    goalLabel: "Goal",
    goal: "Bring users back, for a long time, for what the app gives them.",
    goalBack: "Invest in acquisition? Not yet.",
    questionLabel: "Question",
    question: "Do they come back to do what the app exists for?",
    questionNote: "One of the questions of the Retention pillar",
    questionBack: "One user in six, at D7.",
    kpiLabel: "KPI",
    kpi: "Core retention at D7",
    kpiNote: "Share of new users who repeat the core action seven days after their first launch.",
    kpiBack: "17%, and you know what it counts.",
    eventLabel: "Event",
    eventBack: "Sent for every run recorded.",
  },
  pillars: {
    title: "Four pillars to steer a mobile app.",
    lead: (total: number) =>
      `Each pillar starts from a goal, asks its questions and answers them with its KPIs: ${total} in all. Its reference KPI is read first, the others explain what is going on.`,
    reference: "Reference KPI",
    others: (count: number) => (count === 1 ? "and 1 more KPI" : `and ${count} more KPIs`),
    items: {
      activation: {
        name: "Activation",
        goal: "Bring new users to the app's value.",
        questions: [
          { question: "How many see the app's value?", kpi: "Activation rate" },
          { question: "How long does it take them?", kpi: "Time to Aha" },
          { question: "At which onboarding step do you lose them?", kpi: "Drop-off by onboarding step" },
        ],
      },
      retention: {
        name: "Retention",
        goal: "Bring them back, for a long time, for what the app gives them.",
        questions: [
          { question: "How many come back at D1, D7 and D30?", kpi: "Core retention" },
          { question: "Through which channels do they come back?", kpi: "Returns by channel" },
          {
            question: "Do those who saw the value come back more?",
            kpi: "Core retention of activated and non-activated users",
          },
        ],
      },
      engagement: {
        name: "Engagement",
        goal: "Make the app a habit, and know what creates value.",
        questions: [
          { question: "How many use it for what it does best?", kpi: "Core usage rate" },
          { question: "How often?", kpi: "Core action frequency" },
          { question: "Which features are really used?", kpi: "Feature adoption rate" },
        ],
      },
      advocacy: {
        name: "Advocacy",
        goal: "Turn satisfied users into a growth lever.",
        questions: [
          { question: "How many recommend the app once they see its value?", kpi: "Recommendation rate" },
          { question: "Are they satisfied, and when?", kpi: "Declared satisfaction" },
          { question: "Do referred users activate?", kpi: "Activation of referred users" },
        ],
      },
    },
    beyondTitle: "And beyond that, each app's own questions.",
    beyond:
      "Why is this form abandoned? Is this new feature adopted? The app adds its own goals, KPIs and events on the same base.",
  },
  mvt: {
    title: "As few events as possible, and none without a purpose.",
    lead: "The bigger a plan gets, the less the team knows what its figures count. Minimum Viable Tracking is the smallest plan that lets you read the four pillars. For a typical app: about a dozen events, and more than fifteen KPIs.",
    readMore: "Read Minimum Viable Tracking",
    foundations: "1. Foundations",
    foundationsNote: "Every app",
    foundationsText: "Identity, common properties, consent and the separation of test data.",
    core: "2. Core",
    coreNote: (events: number, kpis: number) => `${spell(events, true)} events, already ${spell(kpis)} KPIs`,
    mechanics: "3. Mechanics",
    mechanicsNote: "Depends on the app",
    mechanicNames: {
      onboarding: "Onboarding",
      permissions: "Permissions",
      notifications: "Notifications",
      content_sharing: "Content sharing",
      referral: "Referral",
      review_prompt: "Review prompt",
    },
    more: (count: number) => `and ${count} more`,
  },
  apply: {
    title: "Applying AREA, in six steps.",
    lead: "Before the first line of code of an app, to audit an existing one, or with each new feature.",
    steps: [
      {
        title: "Set the goals, pillar by pillar",
        text: "Starting from the typical goals AREA offers. They say why a pillar matters.",
      },
      {
        title: "Define the core action, then the aha moment",
        text: "What the app exists for, and the moment a new user sees its value.",
      },
      {
        title: "Derive the KPIs",
        text: "Each pillar's reference KPI first, then those of the app's own questions.",
      },
      {
        title: "List the app's mechanics",
        text: "Onboarding, permissions, notifications, sharing, referral… Each one brings its events.",
      },
      {
        title: "Implement Minimum Viable Tracking",
        text: "The Foundations first, then the events, following the naming conventions.",
      },
      {
        title: "Check that every KPI is measurable",
        text: "Measurable, partial or not measurable: the verdict says whether the right events come in, and what to fix first.",
      },
    ],
  },
  compare: {
    title: "AREA, AARRR, HEART: three frameworks, three uses.",
    lead: "AARRR and HEART say what to measure, not which events to send: each team builds its own measurement plan. AREA goes all the way to the events, with a structure shared by every mobile app.",
    criterion: "Criterion",
    rows: [
      {
        label: "To measure",
        aarrr: "A startup's growth, from acquisition to revenue",
        heart: "User experience",
        area: "How a mobile app is used",
      },
      {
        label: "From goals to events",
        aarrr: "Through a measurement plan, built for each project",
        heart: "Through a measurement plan, built for each product or feature",
        area: "Built into the framework: a common base of KPIs and events",
      },
      {
        label: "Acquisition and revenue",
        aarrr: "At the heart of the model",
        heart: "Adoption only",
        area: "Outside the pillars. Journeys specific to the business model come in a later version",
      },
      {
        label: "Designed for mobile",
        aarrr: "Generic",
        heart: "Generic",
        area: "Yes",
      },
    ],
  },
  origin: {
    title: "Where AREA comes from",
    quote:
      "“I was looking for a tracking framework to measure the real usage of my factory's apps, simply and in a standard way. None of the existing ones offered a common base, ready to set up in any mobile app. So I wrote one.”",
    author: "Kevin Tersigni, creator of AREA and founder of the igniters studio.",
    more: "Read the full story",
  },
  cta: {
    title: "Open source and versioned.",
    productTitle: "For product teams and founders",
    productText:
      "Agree on each pillar's goals and their KPIs, then give your developers a tracking plan that answers your questions.",
    productLink: "Read the spec",
    studioTitle: "For studios and agencies",
    studioText:
      "KPIs with the same name and the same definition from one app to the next. A new version never forces you to rename an event you already send.",
    studioLink: "See the versions",
    studioAnchor: "stability-and-versions",
    devTitle: "For developers",
    devName: "area-core",
    devText:
      "applies AREA to the repo of a React Native or Expo app, with your own coding agent: deterministic checks, skills that audit the tracking and fix the gaps, and an MCP server. Open source, under Apache 2.0.",
    devLink: "Install area-core",
    devUrl: "https://github.com/igniters-studio/area-core/blob/main/docs/getting-started.md",
  },
  footer: {
    license: "text under CC BY 4.0, registry under CC0 1.0, by",
    languages: "Language",
  },
  docs: {
    navLabel: "Spec pages",
    groups: {
      start: "Start",
      spec: "Spec",
      pillars: "Pillars",
      references: "References",
    },
    home: "Home",
    overview: "Overview",
    editOnGitHub: "View this file on GitHub",
  },
  notFound: {
    title: "Page not found",
    back: "Back to the home page",
  },
};
