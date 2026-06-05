export function SquiggleLeft({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 10 C40 60, 80 80, 30 120 S20 180, 90 190"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SquiggleRight({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 60 C60 20, 120 10, 160 50 S190 100, 100 110"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SemiCircle({ className = "", color = "var(--color-lavender)" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      aria-hidden="true"
    >
      <path d="M0 80 A40 40 0 0 1 80 80 Z" fill={color} />
    </svg>
  );
}

export function TriangleAccent({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true">
      <polygon points="0,60 30,0 60,60" fill="var(--color-coral)" opacity="0.9" />
      <polygon
        points="10,60 35,15 55,60"
        fill="var(--color-coral-dark)"
        opacity="0.7"
        transform="translate(8,-8)"
      />
    </svg>
  );
}
