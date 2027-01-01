export function Buddy({ group, mood = 0 }: { group: number; mood?: number }) {
  return (
    <svg
      className="buddy"
      viewBox="0 0 100 84"
      fill="none"
      stroke="#191916"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.6"
      aria-hidden
    >
      {group === 0 ? (
        <path
          fill="#ff693c"
          d="M18 39 6 20l22 4-1-19 17 12L54 1l7 17L81 6l-4 21 19-3-12 17 14 9-19 5 6 20-20-7-9 15-10-16-20 14 2-21-23 4 14-15L3 41Z"
        />
      ) : group === 1 ? (
        <path fill="#b29aff" d="M15 64V40C15-7 82-9 84 40L85 69Q50 84 15 64Z" />
      ) : (
        <>
          <path d="M50 25V10" />
          <circle cx="50" cy="8" r="5" fill="#ffce39" />
          <rect x="9" y="19" width="82" height="56" rx="17" fill="#66ddae" />
        </>
      )}
      {[40, 59].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="38" rx="9" ry="13" fill="white" />
          <ellipse cx={x + 2} cy="39" rx="4" ry="7" fill="#191916" />
        </g>
      ))}
      <path
        d={
          mood < 0
            ? "M40 62q10-11 20 0"
            : mood > 0
              ? "M37 54q13 23 26 0Z"
              : "M40 55q10 10 20 0"
        }
        fill={mood > 0 ? "#191916" : "none"}
      />
    </svg>
  );
}
