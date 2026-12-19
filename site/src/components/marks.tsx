/** A green check in a circle: the AREA way. Decorative, the text next to it says the same. */
export function GoodMark() {
  return (
    <svg className="mark-good" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" />
      <path d="M7 12.4l3.4 3.4L17 9" />
    </svg>
  );
}
