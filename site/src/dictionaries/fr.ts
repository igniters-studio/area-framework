/**
 * Home page copy, French. The source type: `en.ts` is typed on it, so a missing key fails `tsc`.
 * The wording comes from the spec (README.fr.md, spec/fr/manifesto.md, spec/fr/mvt.md and the
 * pillar pages); where the design said it differently, the spec wins.
 */
const WORDS = [
  "zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
  "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt",
];

/** A count in letters; `capital` for the start of a sentence. */
function spell(count: number, capital = false): string {
  const word = WORDS[count] ?? String(count);
  return capital ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}

/**
 * French typography: a no-break space before `: ; ? ! » %` and after `«`, so that no line starts
 * with a lone sign. Applied to the whole dictionary, so the copy below is typed with plain spaces.
 */
function typeset<T>(value: T): T {
  if (typeof value === "string") {
    return value.replace(/ ([:;?!»%])/g, "\u00a0$1").replace(/« /g, "«\u00a0") as T;
  }
  if (typeof value === "function") {
    return ((...args: unknown[]) => typeset(value(...args))) as T;
  }
  if (Array.isArray(value)) return value.map((item) => typeset(item)) as T;
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, typeset(item)])) as T;
  }
  return value;
}

export const fr = typeset({
  meta: {
    title: "AREA Framework",
    description:
      "Le framework open source pour mesurer l'usage d'une app mobile : des objectifs de l'équipe aux questions, aux KPI et aux events.",
  },
  nav: {
    label: "Navigation principale",
    why: "Pourquoi AREA",
    pillars: "Les quatre piliers",
    apply: "Appliquer",
    compare: "Comparer",
    docs: "Spec",
    github: "GitHub",
  },
  hero: {
    title: "Le framework pour mesurer l'usage d'une app mobile.",
    lead: "AREA part des objectifs de l'équipe. Il en tire les questions à se poser, les KPI qui y répondent, et les actions que l'app doit enregistrer pour les calculer : les events. Une base commune à toutes les apps mobiles, que chacune complète avec ses propres questions.",
    primary: "Découvrir les quatre piliers",
    secondary: "Voir sur GitHub",
    release: "Voir les nouveautés",
    audience:
      "Pour les équipes produit, les studios et les développeurs. Gratuit, open source, aucun outil à installer.",
    panelTitle: "Quatre piliers, chacun avec son objectif et ses questions",
    pillars: {
      activation: {
        goal: "Amener les nouveaux utilisateurs jusqu'à la valeur de l'app",
        questions: "Combien y arrivent ? En combien de temps ?",
      },
      retention: {
        goal: "Les faire revenir, longtemps",
        questions: "Combien reviennent ? Lesquels ? Par quels canaux ?",
      },
      engagement: {
        goal: "Faire de l'app une habitude",
        questions: "À quelle fréquence s'en servent-ils ? Avec quelles features ?",
      },
      advocacy: {
        goal: "Faire des utilisateurs satisfaits un levier de croissance",
        questions: "Sont-ils satisfaits ? Prêts à recommander l'app ?",
      },
    },
    stream: {
      title: "Les events d'une app de course",
      note: "Exemple fictif",
      firstLaunch: "premier lancement",
      steps: "3 étapes",
      day1: "J1",
      day3: "J3",
    },
  },
  conviction: {
    title: "L'usage d'une app est son levier de croissance",
    highlight: "le plus sous-exploité.",
    lead: "Bien mesuré, il dit si une feature marche ou pas, ce que les utilisateurs font vraiment et où ils décrochent. Encore faut-il savoir quoi tracker, et pourquoi, dès le départ. C'est le parti pris d'AREA.",
    points: [
      {
        title: "Partir du business, pas des écrans",
        text: "Le plan de tracking suit les objectifs de l'équipe, pas l'arborescence de l'app.",
      },
      {
        title: "Soigner les events avant les KPI",
        text: "Un KPI ne vaut que par les events qui le calculent. Sa qualité se joue dans le plan de tracking, pas dans le dashboard.",
      },
      {
        title: "En faire un outil de décision",
        text: "Le tracking se pense avant la première ligne de code et vit avec l'app. Il ne s'ajoute pas à la fin, feature par feature.",
      },
    ],
  },
  why: {
    title: "Pourquoi AREA ? Parce qu'un même chiffre peut cacher deux réalités.",
    text: [
      "Une app de course à pied affiche 41 % de rétention à J7 : sept jours après l'installation, quatre nouveaux utilisateurs sur dix sont encore là.",
      "Mais ce KPI compte les ouvertures de l'app, pas les courses. Moins de la moitié d'entre eux ont couru à nouveau.",
    ],
    answer:
      "Avec AREA, la rétention ne compte que ceux qui refont l'action pour laquelle l'app existe : ici, courir. Elle affiche 17 %.",
    example: {
      title: "Une app de course à pied",
      note: "Chiffres fictifs",
      decisionLabel: "La décision",
      decision: "« Les gens reviennent. On double le budget d'acquisition. »",
      kpiLabel: "Le KPI qui la porte",
      kpi: "Rétention à J7",
      value: "41 %",
      countLabel: "Ce qu'il compte vraiment",
      countLead: "Sur 100 nouveaux utilisateurs, au septième jour :",
      dots: "Cent points : 17 pleins, 24 vides, 59 éteints",
      core: "ont couru à nouveau",
      opened: "ont seulement rouvert l'app",
      lost: "ne sont pas revenus",
    },
    trapsTitle: "Trois autres pièges courants sur mobile",
    withArea: "Avec AREA :",
    traps: {
      onboarding: {
        label: "Activation",
        value: "78 %",
        kpi: "d'activation",
        read: "« L'onboarding convainc. »",
        real: "Non : ils ont passé les écrans, mais 31 % seulement ont lancé une course.",
        counted: "31 % ont couru",
        extra: "47 % n'ont pas couru",
        area: "l'activation se lit sur l'aha moment, quand l'utilisateur voit la valeur de l'app.",
      },
      renamed: {
        label: "Engagement",
        value: "−38 %",
        kpi: "de courses en un mois",
        read: "« Les utilisateurs décrochent. »",
        real: "Non : la version 2.4 a renommé l'event, et le KPI suit l'ancien nom.",
        notCounted: "run_saved, non compté",
        chart:
          "La courbe de workout_saved s'arrête à la version 2.4, celle de run_saved prend la suite au même niveau",
        area: "un event déjà envoyé garde son nom.",
      },
      testData: {
        label: "Activation au lancement",
        value: "62 %",
        kpi: "d'activation, sur 50 installations",
        read: "« Le lancement prend. »",
        real: "Pas encore : 20 installations sont celles de l'équipe. Sans elles, 37 %.",
        counted: "11 vrais utilisateurs",
        extra: "20 comptes de test",
        area: "les données de test sont mises à part.",
      },
    },
    checksTitle: "Trois questions avant de croire un KPI.",
    checksLead:
      "Dans ces quatre exemples, le calcul est juste. Ce sont les events, ou ce qu'on leur fait dire, qui trompent.",
    checks: [
      {
        name: "Validité",
        question: "Le KPI répond-il à la question ?",
        text: "Il compte un résultat obtenu, pas une ouverture ni un écran passé.",
      },
      {
        name: "Qualité",
        question: "Ses events sont-ils bien envoyés ?",
        text: "Ils partent de partout où l'action se fait, gardent leur nom et écartent les données de test.",
      },
      {
        name: "Lisibilité",
        question: "Sait-on ce qu'on peut en conclure ?",
        text: "Chaque KPI de référence se lit avec son volume et un verdict : mesurable, partiel ou non mesurable.",
      },
    ],
    limit:
      "AREA ne vérifie pas chaque valeur envoyée par l'app. Il donne des KPI dont on connaît le sens.",
  },
  chain: {
    title: "Objectif, KPI, event : tout se tient.",
    lead: "Un event, c'est une action que l'app enregistre. Dans AREA, pas d'event sans KPI, et pas de KPI sans question. Un objectif ouvre plusieurs questions, et un même event sert à plusieurs KPI.",
    down: "Le plan se conçoit de l'objectif vers l'event",
    up: "Le résultat se lit de l'event vers l'objectif",
    goalLabel: "Objectif",
    goal: "Faire revenir les utilisateurs, longtemps, pour ce que l'app leur apporte.",
    goalBack: "Investir dans l'acquisition ? Pas encore.",
    questionLabel: "Question",
    question: "Reviennent-ils faire ce pour quoi l'app existe ?",
    questionNote: "Une des questions du pilier Rétention",
    questionBack: "Un utilisateur sur six, à J7.",
    kpiLabel: "KPI",
    kpi: "Rétention cœur à J7",
    kpiNote: "Part des nouveaux utilisateurs qui refont l'action cœur sept jours après leur premier lancement.",
    kpiBack: "17 %, et on sait ce qu'il compte.",
    eventLabel: "Event",
    eventBack: "Envoyé à chaque course enregistrée.",
  },
  pillars: {
    title: "Quatre piliers pour piloter une app mobile.",
    lead: (total: number) =>
      `Chaque pilier part d'un objectif, pose ses questions et y répond par ses KPI : ${total} au total. Son KPI de référence se lit en premier, les autres expliquent ce qui se passe.`,
    reference: "KPI de référence",
    others: (count: number) => (count === 1 ? "et 1 autre KPI" : `et ${count} autres KPI`),
    items: {
      activation: {
        name: "Activation",
        goal: "Amener les nouveaux utilisateurs jusqu'à la valeur de l'app.",
        questions: [
          { question: "Combien perçoivent la valeur de l'app ?", kpi: "Taux d'activation" },
          { question: "Combien de temps leur faut-il ?", kpi: "Time to Aha" },
          { question: "À quelle étape de l'onboarding les perd-on ?", kpi: "Abandon par étape" },
        ],
      },
      retention: {
        name: "Rétention",
        goal: "Les faire revenir, longtemps, pour ce que l'app leur apporte.",
        questions: [
          { question: "Combien reviennent à J1, J7 et J30 ?", kpi: "Rétention cœur" },
          { question: "Par quels canaux reviennent-ils ?", kpi: "Retours par canal" },
          {
            question: "Ceux qui ont perçu la valeur reviennent-ils plus ?",
            kpi: "Rétention des activés et des non activés",
          },
        ],
      },
      engagement: {
        name: "Engagement",
        goal: "Faire de l'app une habitude, et savoir ce qui crée de la valeur.",
        questions: [
          { question: "Combien s'en servent pour ce qu'elle sait faire ?", kpi: "Taux d'usage cœur" },
          { question: "À quelle fréquence ?", kpi: "Fréquence de l'action cœur" },
          { question: "Quelles features sont vraiment utilisées ?", kpi: "Adoption d'une feature" },
        ],
      },
      advocacy: {
        name: "Advocacy",
        goal: "Faire des utilisateurs satisfaits un levier de croissance.",
        questions: [
          {
            question: "Combien recommandent l'app après en avoir perçu la valeur ?",
            kpi: "Taux de recommandation",
          },
          { question: "Sont-ils satisfaits, et à quel moment ?", kpi: "Satisfaction déclarée" },
          { question: "Les filleuls s'activent-ils ?", kpi: "Activation des filleuls" },
        ],
      },
    },
    beyondTitle: "Et au-delà, les questions propres à chaque app.",
    beyond:
      "Pourquoi ce formulaire est-il abandonné ? Cette nouvelle feature est-elle adoptée ? L'app ajoute ses objectifs, ses KPI et ses events sur la même base.",
  },
  mvt: {
    title: "Le moins d'events possible, et rien d'inutile.",
    lead: "Plus un plan est gros, moins l'équipe sait ce que ses chiffres comptent. Le Minimum Viable Tracking est le plus petit plan qui permet de lire les quatre piliers. Pour une app courante : une douzaine d'events, et plus d'une quinzaine de KPI.",
    readMore: "Lire le Minimum Viable Tracking",
    foundations: "1. Fondations",
    foundationsNote: "Toutes les apps",
    foundationsText:
      "Identité, propriétés communes, consentement et séparation des données de test.",
    core: "2. Socle",
    coreNote: (events: number, kpis: number) => `${spell(events, true)} events, déjà ${spell(kpis)} KPI`,
    mechanics: "3. Mécaniques",
    mechanicsNote: "Selon l'app",
    mechanicNames: {
      onboarding: "Onboarding",
      permissions: "Autorisations",
      notifications: "Notifications",
      content_sharing: "Partage de contenu",
      referral: "Parrainage",
      review_prompt: "Demande de note",
    },
    more: (count: number) => `et ${count} autres`,
  },
  apply: {
    title: "Appliquer AREA, en six étapes.",
    lead: "Avant la première ligne de code d'une app, pour auditer une app existante, ou à chaque nouvelle feature.",
    steps: [
      {
        title: "Fixer les objectifs, pilier par pilier",
        text: "En partant des objectifs types qu'AREA propose. Ce sont eux qui disent pourquoi un pilier compte.",
      },
      {
        title: "Définir l'action cœur, puis l'aha moment",
        text: "Ce pour quoi l'app existe, et le moment où un nouvel utilisateur en perçoit la valeur.",
      },
      {
        title: "En déduire les KPI",
        text: "Le KPI de référence de chaque pilier d'abord, puis ceux des questions propres à l'app.",
      },
      {
        title: "Lister les mécaniques de l'app",
        text: "Onboarding, autorisations, notifications, partage, parrainage… Chacune apporte ses events.",
      },
      {
        title: "Implémenter le Minimum Viable Tracking",
        text: "Les Fondations d'abord, puis les events, selon les conventions de nommage.",
      },
      {
        title: "Vérifier que chaque KPI est mesurable",
        text: "Mesurable, partiel ou non mesurable : le verdict dit si les bons events remontent, et quoi corriger d'abord.",
      },
    ],
  },
  compare: {
    title: "AREA, AARRR, HEART : trois frameworks, trois usages.",
    lead: "AARRR et HEART disent quoi mesurer, pas quels events envoyer : chaque équipe construit son plan de mesure. AREA va jusqu'aux events, avec une structure commune à toutes les apps mobiles.",
    criterion: "Critère",
    rows: [
      {
        label: "Pour mesurer",
        aarrr: "La croissance d'une startup, de l'acquisition au revenu",
        heart: "L'expérience utilisateur",
        area: "L'usage d'une app mobile",
      },
      {
        label: "De l'objectif aux events",
        aarrr: "Par un plan de mesure, à construire pour chaque projet",
        heart: "Par un plan de mesure, à construire pour chaque produit ou feature",
        area: "Intégré au framework : une base commune de KPI et d'events",
      },
      {
        label: "Acquisition et revenu",
        aarrr: "Au cœur du modèle",
        heart: "Adoption seulement",
        area: "Hors des piliers. Les parcours propres au modèle économique arrivent dans une prochaine version",
      },
      {
        label: "Pensé pour le mobile",
        aarrr: "Générique",
        heart: "Générique",
        area: "Oui",
      },
    ],
  },
  origin: {
    title: "D'où vient AREA",
    quote:
      "« Je cherchais un framework de tracking pour être capable de mesurer simplement et de manière standard l'usage réel des apps de ma factory. Aucune des solutions existantes ne proposait une base commune, prête à poser dans n'importe quelle app mobile. Alors j'en ai écrit un. »",
    author: "Kevin Tersigni, créateur d'AREA et fondateur du studio igniters.",
    more: "Lire l'histoire",
  },
  cta: {
    title: "Open source et versionné.",
    productTitle: "Pour les équipes produit et les founders",
    productText:
      "Mettez-vous d'accord sur les objectifs de chaque pilier et leurs KPI, puis donnez à vos développeurs un plan de tracking qui répond à vos questions.",
    productLink: "Lire la spec",
    studioTitle: "Pour les studios et les agences",
    studioText:
      "Des KPI qui portent le même nom et la même définition d'une app à l'autre. Une nouvelle version n'oblige jamais à renommer un event déjà envoyé.",
    studioLink: "Voir les versions",
    studioAnchor: "stabilité-et-versions",
    devTitle: "Pour les développeurs",
    devName: "area-core",
    devText:
      "applique AREA au repo d'une app React Native ou Expo, avec votre agent de code : des checks déterministes, des skills qui auditent le tracking et corrigent les manques, et un serveur MCP. Open source, sous licence Apache 2.0.",
    devLink: "Installer area-core",
    devUrl: "https://github.com/igniters-studio/area-core/blob/main/docs/fr/getting-started.md",
  },
  footer: {
    license: "texte sous licence CC BY 4.0, registre sous CC0 1.0, par",
    languages: "Langue",
  },
  docs: {
    navLabel: "Pages de la spec",
    groups: {
      start: "Commencer",
      spec: "Spec",
      pillars: "Piliers",
      references: "Repères",
    },
    home: "Accueil",
    overview: "Présentation",
    editOnGitHub: "Voir ce fichier sur GitHub",
  },
  notFound: {
    title: "Page introuvable",
    back: "Retour à l'accueil",
  },
});

export type Dictionary = typeof fr;
