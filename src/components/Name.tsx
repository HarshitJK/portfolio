// A fixed viewBox keeps the custom lettering consistent across system fonts.
export function Name() {
  return (
    <h1>
      <span className="sr-only">HARSHIT JK</span>
      <svg viewBox="0 0 666 82" fill="url(#steel)" aria-hidden>
        <defs>
          <linearGradient id="steel" x2="0" y2="1">
            <stop stopColor="white" />
            <stop offset=".54" stopColor="#f0f1f4" />
            <stop offset="1" stopColor="#b6bac2" />
          </linearGradient>
          <path id="stem" d="M0 1h18v31h32V1h18v80H50V49H18v32H0Z" />
        </defs>
        <use href="#stem" />
        <path
          transform="translate(73)"
          fillRule="evenodd"
          d="M0 81 30 1h23l30 80H63l-5-15H25l-5 15Zm30-30h23L41.5 18Z"
        />
        <path
          transform="translate(161)"
          fillRule="evenodd"
          d="M0 1h43q24 0 24 23v5q0 16-15 21l19 31H50L33 53H18v28H0Zm18 16v20h22q9 0 9-8v-4q0-8-9-8Z"
        />
        <path
          transform="translate(237)"
          d="M66 25H48q0-10-11-10H28q-10 0-10 8 0 6 10 8l19 3q21 4 21 23 0 25-29 25H28Q0 82 0 56h18q0 11 12 11h9q11 0 11-9 0-7-10-8l-20-4Q0 42 0 24 0 0 28 0h10q28 0 28 25Z"
        />
        <use href="#stem" x="314" />
        <path d="M394 1h18v80h-18ZM420 1h68v16h-25v64h-18V17h-25Z" />
        <g transform="translate(27)">
          <path d="M512 1h18v54q0 26-25 26h-21V64h17q11 0 11-11Z" />
          <path d="M542 1h18v36l30-36h22l-31 36 33 44h-23l-22-31-9 10v21h-18Z" />
          <path fill="var(--hot)" d="M621 64h17v17h-17Z" />
        </g>
      </svg>
    </h1>
  )
}
