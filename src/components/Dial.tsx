import { memo } from 'react'
export const Dial = memo(function Dial() {
  return (
    <svg className="dial" viewBox="-300 -300 600 600" fill="none" aria-hidden>
      <g stroke="currentColor">
        <circle r="246" opacity=".32" strokeWidth=".7" />
        <circle
          r="256"
          strokeDasharray="246 24 34 175 9 316"
          transform="rotate(16)"
          opacity=".68"
        />
        <circle
          r="261"
          strokeDasharray="45 800 115 800"
          transform="rotate(-49)"
          strokeWidth="3"
        />
        <circle r="283" strokeDasharray="2 8" opacity=".45" />
        {Array.from({ length: 180 }, (_, i) => (
          <path
            key={i}
            d={'M0 -275v' + (i % 15 ? (i % 5 ? 4 : 8) : 14)}
            transform={'rotate(' + i * 2 + ')'}
            opacity={i % 5 ? 0.42 : 0.9}
          />
        ))}
        {[0, 90, 180, 270].map((a) => (
          <path
            key={a}
            transform={'rotate(' + a + ')'}
            d="M0 -294v23m-5 -11h10M-4 -254l4 6 4-6z"
            fill="currentColor"
          />
        ))}
      </g>
      <g stroke="var(--gold)" opacity=".7">
        {[45, 135, 225, 315].map((a) => (
          <path
            key={a}
            transform={'rotate(' + a + ')'}
            d="M0 -299v12m-6 -6h12M-17 -265h34"
          />
        ))}
        <circle r="237" strokeDasharray="95 650" transform="rotate(116)" />
      </g>
    </svg>
  )
})
