// SVG sprite (orange dot + arrow) and small icon components.

export function SvgSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="orange" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="14" fill="#F7861B" />
        </symbol>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
      </defs>
    </svg>
  );
}

export function Orange({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href="#orange" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href="#arrow" />
    </svg>
  );
}
