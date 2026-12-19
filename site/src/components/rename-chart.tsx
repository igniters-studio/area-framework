/**
 * A trend broken by a renamed event (illustrative): the old name stops at version 2.4, the new one
 * takes over at the same level. When the card scrolls into view, the first curve draws itself, then
 * the second one, through a mask because it is dashed.
 */
export function RenameChart({ label, notCounted }: { label: string; notCounted: string }) {
  const renamed = "M250 78 L290 40 L330 26 L380 30 L430 20 L476 24";
  return (
    <div className="trap-visual">
      <svg className="rename-chart" viewBox="0 0 480 84" role="img" aria-label={label}>
        <mask id="rename-chart-new" maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="84">
          <path className="reveal-new" d={renamed} pathLength={1} />
        </mask>
        <line className="release-line" x1="250" y1="4" x2="250" y2="80" />
        <path
          className="line-old"
          d="M4 34 L54 26 L104 32 L154 22 L204 28 L250 24 L290 62 L330 76 L476 78"
          pathLength={1}
        />
        <path className="line-new" d={renamed} mask="url(#rename-chart-new)" />
      </svg>
      <div className="trap-legend mono">
        <span className="counted">workout_saved</span>
        <span className="extra">{notCounted}</span>
      </div>
    </div>
  );
}
