import type { Dictionary } from "@/dictionaries/fr";
import type { PillarId } from "@/lib/registry";

/**
 * The first week of a fictional running app, event by event; values come from the registry's closed
 * lists. The list is rendered twice so that the scrolling loop has no seam.
 */
export function EventStream({ t }: { t: Dictionary["hero"]["stream"] }) {
  const rows: [string, string, string, PillarId][] = [
    ["0:00", "app_opened", t.firstLaunch, "activation"],
    ["0:38", "onboarding_completed", t.steps, "activation"],
    ["1:12", "aha_moment_reached", "", "activation"],
    ["1:12", "core_action_completed", '"run"', "engagement"],
    [t.day1, "notification_opened", '"streak_reminder"', "retention"],
    [t.day1, "core_action_completed", '"run"', "retention"],
    [t.day3, "satisfaction_prompt_answered", '"positive"', "advocacy"],
    [t.day3, "invite_shared", '"link_copied"', "advocacy"],
  ];
  return (
    <div className="stream-card">
      <div className="stream-head">
        <span className="stream-title">
          <span className="live-dot" />
          {t.title}
        </span>
        <span className="note">{t.note}</span>
      </div>
      <div className="stream-box" aria-hidden="true">
        <ul className="stream">
          {[...rows, ...rows].map(([time, name, detail, pillar], index) => (
            <li key={index}>
              <span className="bar" style={{ background: `var(--${pillar}-dark)` }} />
              <span className="time">{time}</span>
              <span className="name">{name}</span>
              <span className="detail">{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
