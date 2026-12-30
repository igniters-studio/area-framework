import GithubSlugger from "github-slugger";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { Wordmark } from "@/components/chrome";
import { EventStream } from "@/components/event-stream";
import { GoodMark } from "@/components/marks";
import { RenameChart } from "@/components/rename-chart";
import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/dictionaries/fr";
import { type Lang, REPO_URL, sitePath } from "@/lib/content";
import { areaVersion, coreKpis, kpiCounts, type PillarId, pillarMechanics } from "@/lib/registry";

const PILLARS: readonly PillarId[] = ["activation", "retention", "engagement", "advocacy"];

/** The mechanics the home page names; the rest are counted from the registry. */
const SHOWN_MECHANICS = [
  "onboarding",
  "permissions",
  "notifications",
  "content_sharing",
  "referral",
  "review_prompt",
] as const;

const CORE_EVENTS = ["app_opened", "aha_moment_reached", "core_action_completed"];

/** The fictional example, per 100 new users at D7: 17 ran again, 24 only opened the app. */
const RAN_AGAIN = 17;
const ONLY_OPENED = 24;

/** A pillar's colors, as the custom properties the pillar, trap and goal styles read. */
const pillarColors = (pillar: PillarId) =>
  ({
    "--pillar": `var(--${pillar})`,
    "--pillar-tint": `var(--${pillar}-tint)`,
    "--pillar-ink": `var(--${pillar}-ink)`,
    "--pillar-dark": `var(--${pillar}-dark)`,
  }) as CSSProperties;

function Trap({
  pillar,
  t,
  withArea,
  children,
}: {
  pillar: PillarId;
  t: { label: string; value: string; kpi: string; read: string; real: string; area: string };
  withArea: string;
  children: ReactNode;
}) {
  return (
    <article className="trap" style={pillarColors(pillar)} data-reveal>
      <div className="trap-head">
        <span className="trap-label">{t.label}</span>
        <h4>
          <span className="trap-value">{t.value}</span> <span className="trap-kpi">{t.kpi}</span>
        </h4>
      </div>
      {children}
      <p className="trap-text">
        <span className="read">{t.read}</span> <strong>{t.real}</strong>
      </p>
      <p className="trap-area">
        <GoodMark />
        <span>
          <strong>{withArea}</strong> {t.area}
        </span>
      </p>
    </article>
  );
}

/** A figure's bar, cut into what it should count and what it counts on top. */
function Split({ counted, extra, t }: { counted: number; extra: number; t: { counted: string; extra: string } }) {
  return (
    <div className="trap-visual">
      <div className="split" aria-hidden="true">
        <span className="split-counted" style={{ flexGrow: counted }} />
        <span className="split-extra" style={{ flexGrow: extra }} />
      </div>
      <div className="trap-legend">
        <span className="counted">{t.counted}</span>
        <span className="extra">{t.extra}</span>
      </div>
    </div>
  );
}

export function Home({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const counts = kpiCounts();
  const total = PILLARS.reduce((sum, pillar) => sum + counts[pillar], 0);
  const hiddenMechanics = pillarMechanics().length - SHOWN_MECHANICS.length;
  const storyAnchor = new GithubSlugger().slug(dict.origin.title);
  const { hero, conviction, why, chain, pillars, mvt } = dict;

  return (
    <main id="top">
      <Reveal />
      <section className="wrap hero">
        <div className="hero-copy">
          <h1>
            <span className="hero-name">
              <Wordmark />
            </span>{" "}
            <span className="hero-title">{hero.title}</span>
          </h1>
          <p className="hero-lead">{hero.lead}</p>
          <div className="actions">
            <a href="#pillars" className="button button-dark">
              {hero.primary}
            </a>
            <a href={REPO_URL} className="button button-light">
              {hero.secondary}
            </a>
          </div>
          <a href={`${REPO_URL}/blob/main/CHANGELOG.md`} className="release">
            <span className="release-version">v{areaVersion()}</span>
            {hero.release}
            <svg className="release-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="hero-audience">{hero.audience}</p>
        </div>

        <figure className="panel">
          <figcaption className="panel-title">{hero.panelTitle}</figcaption>
          <ul className="goal-list">
            {PILLARS.map((pillar) => (
              <li key={pillar} style={pillarColors(pillar)}>
                <span className="goal-initial" aria-hidden="true">
                  {pillars.items[pillar].name.charAt(0)}
                </span>
                <span className="goal-text">
                  <span className="goal-pillar">{pillars.items[pillar].name}</span>
                  <span className="goal">{hero.pillars[pillar].goal}</span>
                  <span className="goal-questions">{hero.pillars[pillar].questions}</span>
                </span>
              </li>
            ))}
          </ul>
          <EventStream t={hero.stream} />
        </figure>
      </section>

      <section aria-labelledby="conviction-title" className="band-ink">
        <div className="wrap section conviction">
          <div className="stack" style={{ gap: 28 }}>
            <h2 id="conviction-title" className="h2">
              {conviction.title} <span className="highlight">{conviction.highlight}</span>
            </h2>
            <p className="lead">{conviction.lead}</p>
          </div>
          <ul className="points">
            {conviction.points.map((point) => (
              <li key={point.title} data-reveal>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="why" aria-labelledby="why-title" className="band-paper">
        <div className="wrap section why">
          <div className="split-columns">
            <div className="stack" style={{ gap: 20 }}>
              <h2 id="why-title" className="h2">
                {why.title}
              </h2>
              {why.text.map((paragraph) => (
                <p key={paragraph} className="lead">
                  {paragraph}
                </p>
              ))}
              <p className="lead why-answer">{why.answer}</p>
            </div>
            <figure className="panel example" data-reveal>
              <figcaption className="example-head">
                <span>{why.example.title}</span>
                <span className="note">{why.example.note}</span>
              </figcaption>
              <div className="example-step">
                <span className="note">{why.example.decisionLabel}</span>
                <span className="example-big">{why.example.decision}</span>
              </div>
              <div className="example-step example-kpi">
                <span className="stack" style={{ gap: 6 }}>
                  <span className="note">{why.example.kpiLabel}</span>
                  <span className="example-big">{why.example.kpi}</span>
                </span>
                <span className="example-value">{why.example.value}</span>
              </div>
              <div className="example-step example-count">
                <span className="stack" style={{ gap: 6 }}>
                  <span className="note">{why.example.countLabel}</span>
                  <span>{why.example.countLead}</span>
                </span>
                <div className="dots" role="img" aria-label={why.example.dots}>
                  {Array.from({ length: 100 }, (_, index) => (
                    <span
                      key={index}
                      className={index < RAN_AGAIN ? "core" : index < RAN_AGAIN + ONLY_OPENED ? "opened" : "lost"}
                    />
                  ))}
                </div>
                <ul className="dots-legend">
                  <li>
                    <span className="dot core" />
                    <span>
                      <strong>{RAN_AGAIN}</strong> {why.example.core}
                    </span>
                  </li>
                  <li>
                    <span className="dot opened" />
                    <span>
                      <strong>{ONLY_OPENED}</strong> {why.example.opened}
                    </span>
                  </li>
                  <li className="muted">
                    <span className="dot lost" />
                    <span>
                      <strong>{100 - RAN_AGAIN - ONLY_OPENED}</strong> {why.example.lost}
                    </span>
                  </li>
                </ul>
              </div>
            </figure>
          </div>

          <div className="stack" style={{ gap: 20 }}>
            <h3 className="traps-title">{why.trapsTitle}</h3>
            <div className="traps">
              <Trap pillar="activation" t={why.traps.onboarding} withArea={why.withArea}>
                <Split counted={31} extra={47} t={why.traps.onboarding} />
              </Trap>
              <Trap pillar="engagement" t={why.traps.renamed} withArea={why.withArea}>
                <RenameChart label={why.traps.renamed.chart} notCounted={why.traps.renamed.notCounted} />
              </Trap>
              <Trap pillar="activation" t={why.traps.testData} withArea={why.withArea}>
                <Split counted={11} extra={20} t={why.traps.testData} />
              </Trap>
            </div>
          </div>

          <div className="stack" style={{ gap: 24 }}>
            <div className="stack" style={{ gap: 8 }}>
              <h3 className="checks-title">{why.checksTitle}</h3>
              <p className="lead" style={{ maxWidth: "54em" }}>
                {why.checksLead}
              </p>
            </div>
            <ul className="checks">
              {why.checks.map((check) => (
                <li key={check.name} data-reveal>
                  <span className="check-name">{check.name}</span>
                  <span className="check-question">{check.question}</span>
                  <span className="check-text">{check.text}</span>
                </li>
              ))}
            </ul>
            <p className="why-limit">{why.limit}</p>
          </div>
        </div>
      </section>

      <section id="chain" aria-labelledby="chain-title" className="band-ink">
        <div className="wrap section chain">
          <div className="split-columns chain-head">
            <h2 id="chain-title" className="h2">
              {chain.title}
            </h2>
            <p className="lead">{chain.lead}</p>
          </div>
          <div className="stack" style={{ gap: 18 }}>
            <div className="flow-line flow-down" aria-hidden="true">
              <span className="label">{chain.down}</span>
              <span className="rule" />
              <span className="tip" />
            </div>
            <ol className="chain-cards" data-reveal>
              <li className="up up4">
                <span className="small">{chain.goalLabel}</span>
                <span className="big grow">{chain.goal}</span>
                <span className="back">{chain.goalBack}</span>
              </li>
              <li className="up up3">
                <span className="small">{chain.questionLabel}</span>
                <span className="big">{chain.question}</span>
                <span className="question-note grow">{chain.questionNote}</span>
                <span className="back">{chain.questionBack}</span>
              </li>
              <li className="up up2">
                <span className="small">{chain.kpiLabel}</span>
                <span className="big">{chain.kpi}</span>
                <span className="kpi-note grow">{chain.kpiNote}</span>
                <span className="back">{chain.kpiBack}</span>
              </li>
              <li className="up up1 card-event">
                <span className="small">{chain.eventLabel}</span>
                <span className="event">core_action_completed</span>
                <span className="prop grow">core_action_type: &quot;run&quot;</span>
                <span className="back">{chain.eventBack}</span>
              </li>
            </ol>
            <div className="flow-line flow-up" aria-hidden="true">
              <span className="tip" />
              <span className="rule">
                <span className="back-dot" />
                <span className="back-dot b2" />
                <span className="back-dot b3" />
              </span>
              <span className="label">{chain.up}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="pillars" aria-labelledby="pillars-title" className="wrap section">
        <div className="stack" style={{ gap: 16, maxWidth: 1000 }}>
          <h2 id="pillars-title" className="h2">
            {pillars.title}
          </h2>
          <p className="lead">{pillars.lead(total)}</p>
        </div>
        <div className="pillar-grid" data-reveal>
          {PILLARS.map((pillar) => {
            const item = pillars.items[pillar];
            return (
              <Link
                key={pillar}
                href={sitePath(lang, `spec/pillars/${pillar}`)}
                className="pillar"
                style={pillarColors(pillar)}
              >
                <h3 aria-label={item.name}>
                  <span aria-hidden="true" className="pillar-initial">
                    {item.name.charAt(0)}
                  </span>
                  <span aria-hidden="true" className="pillar-rest">
                    {item.name.slice(1)}
                  </span>
                </h3>
                <span className="pillar-goal">{item.goal}</span>
                <ul className="pillar-questions">
                  {item.questions.map(({ question, kpi }, index) => (
                    <li key={kpi}>
                      <span className="pillar-question">{question}</span>
                      <span className="pillar-kpi">{kpi}</span>
                      {index === 0 && <span className="pillar-reference">{pillars.reference}</span>}
                    </li>
                  ))}
                </ul>
                <span className="pillar-others">{pillars.others(counts[pillar] - item.questions.length)}</span>
              </Link>
            );
          })}
        </div>
        <p className="beyond">
          <strong>{pillars.beyondTitle}</strong> {pillars.beyond}
        </p>
      </section>

      <section id="mvt" aria-labelledby="mvt-title" className="band-paper">
        <div className="wrap section">
          <div className="split-columns">
            <div className="stack" style={{ gap: 18, alignItems: "flex-start" }}>
              <h2 id="mvt-title" className="h2">
                {mvt.title}
              </h2>
              <p className="lead">{mvt.lead}</p>
              <Link href={sitePath(lang, "spec/mvt")} className="mvt-link">
                {mvt.readMore}
              </Link>
            </div>
            <div className="layers" data-reveal>
              <div className="layer">
                <div className="layer-head">
                  <span className="layer-name">{mvt.foundations}</span>
                  <span className="layer-note">{mvt.foundationsNote}</span>
                </div>
                <span className="layer-text">{mvt.foundationsText}</span>
              </div>
              <div className="layer layer-core">
                <div className="layer-head">
                  <span className="layer-name">{mvt.core}</span>
                  <span className="layer-note">{mvt.coreNote(CORE_EVENTS.length, coreKpis(lang).length)}</span>
                </div>
                <div className="layer-chips mono">
                  {CORE_EVENTS.map((event) => (
                    <span key={event}>{event}</span>
                  ))}
                </div>
              </div>
              <div className="layer">
                <div className="layer-head">
                  <span className="layer-name">{mvt.mechanics}</span>
                  <span className="layer-note">{mvt.mechanicsNote}</span>
                </div>
                <div className="layer-chips">
                  {SHOWN_MECHANICS.map((id) => (
                    <span key={id}>{mvt.mechanicNames[id]}</span>
                  ))}
                  {hiddenMechanics > 0 && <span className="more">{mvt.more(hiddenMechanics)}</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" aria-labelledby="apply-title" className="wrap section">
        <div className="stack" style={{ gap: 16, maxWidth: 1000 }}>
          <h2 id="apply-title" className="h2">
            {dict.apply.title}
          </h2>
          <p className="lead">{dict.apply.lead}</p>
        </div>
        <ol className="steps">
          {dict.apply.steps.map((step, index) => (
            <li key={step.title} data-reveal>
              <span className="step-number" style={{ color: `var(--${PILLARS[index % PILLARS.length]})` }}>
                {index + 1}
              </span>
              <strong>{step.title}</strong>
              <span className="text">{step.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="origin-title" className="band-paper">
        <figure className="wrap origin">
          <h2 id="origin-title">{dict.origin.title}</h2>
          <div className="origin-body">
            <blockquote>{dict.origin.quote}</blockquote>
            <figcaption>
              {dict.origin.author}{" "}
              <Link href={`${sitePath(lang, "about")}#${storyAnchor}`}>{dict.origin.more}</Link>
            </figcaption>
          </div>
        </figure>
      </section>

      <section id="compare" aria-labelledby="compare-title" className="wrap compare">
        <div className="stack" style={{ gap: 16, maxWidth: 1060 }}>
          <h2 id="compare-title" className="h2">
            {dict.compare.title}
          </h2>
          <p className="lead">{dict.compare.lead}</p>
        </div>
        <div className="compare-table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">{dict.compare.criterion}</th>
                <th scope="col" className="area">
                  <Wordmark />
                </th>
                <th scope="col">AARRR</th>
                <th scope="col">HEART</th>
              </tr>
            </thead>
            <tbody>
              {dict.compare.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td className="area">{row.area}</td>
                  <td>{row.aarrr}</td>
                  <td>{row.heart}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="cta-title" className="wrap cta-section">
        <div className="cta">
          <h2 id="cta-title" className="h2">
            {dict.cta.title}
          </h2>
          <div className="cta-cards">
            <div className="cta-card">
              <h3>{dict.cta.productTitle}</h3>
              <p>{dict.cta.productText}</p>
              <Link href={sitePath(lang, "about")} className="button button-light">
                {dict.cta.productLink}
              </Link>
            </div>
            <div className="cta-card">
              <h3>{dict.cta.studioTitle}</h3>
              <p>{dict.cta.studioText}</p>
              <Link
                href={`${sitePath(lang, "spec/conventions")}#${dict.cta.studioAnchor}`}
                className="button button-light"
              >
                {dict.cta.studioLink}
              </Link>
            </div>
            <div className="cta-card">
              <h3>{dict.cta.devTitle}</h3>
              <p>
                <strong>{dict.cta.devName}</strong> {dict.cta.devText}
              </p>
              <a href={dict.cta.devUrl} className="button button-light">
                {dict.cta.devLink}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
