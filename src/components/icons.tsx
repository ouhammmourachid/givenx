/** The round arrow at the end of a link that opens a page. */
export function RoundArrow() {
  return (
    <i className="round-arrow" aria-hidden>
      <svg viewBox="0 0 30 30" width="30" height="30">
        <circle className="round-arrow-disc" cx="15" cy="15" r="15" />
        <path d="M9.5 15h11M16.5 11l4 4-4 4" fill="none" stroke="#0d1630" strokeWidth="1.8" />
      </svg>
    </i>
  );
}

export function SmallArrow() {
  return (
    <i className="small-arrow" aria-hidden>
      <svg viewBox="0 0 14 10" width="14" height="10" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M0 5h12M8.5 1l4 4-4 4" />
      </svg>
    </i>
  );
}

export function DownArrow() {
  return (
    <svg viewBox="0 0 12 14" width="12" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M6 1v12M1.5 8.5L6 13l4.5-4.5" />
    </svg>
  );
}

export function Chevron() {
  return (
    <svg viewBox="0 0 10 6" width="10" height="6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M1 1l4 4 4-4" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M3 5.5h18v13H3z" />
      <path d="m3.5 6.5 8.5 7 8.5-7" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M12 20.5c4-4.2 6-7.5 6-10.3a6 6 0 0 0-12 0c0 2.8 2 6.1 6 10.3z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  );
}

/** Turns into a minus when its line is open. */
export function Plus() {
  return <i className="plus" aria-hidden />;
}
