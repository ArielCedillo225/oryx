import { useId } from 'react'

export default function OryxLogo({ size = 38, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const clipId = `oryx-clip-${uid}`
  const mask0Id = `oryx-mask0-${uid}`
  const mask1Id = `oryx-mask1-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 340 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="OryxDev Logo"
    >
      <g clipPath={`url(#${clipId})`}>
        <rect width="340" height="340" rx="32" fill="#F8FAFC" />
        <mask
          id={mask0Id}
          style={{ maskType: 'luminance' }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="340"
          height="340"
        >
          <path d="M340 0H0V340H340V0Z" fill="white" />
        </mask>
        <g mask={`url(#${mask0Id})`}>
          <path d="M340 0H0V340H340V0Z" fill="#F8FAFC" />
          <path
            d="M226.598 58.7789C258.085 58.7789 283.61 84.3042 283.61 115.791V228.888H283.593C282.899 259.77 257.647 284.592 226.598 284.592H115.136C84.0862 284.592 58.8352 259.77 58.1398 228.888H58.1237V115.791C58.1237 84.3042 83.6489 58.7789 115.136 58.7789H226.598ZM122.392 220.324H219.341V123.047H122.392V220.324Z"
            fill="#0B1220"
          />
          <mask
            id={mask1Id}
            style={{ maskType: 'alpha' }}
            maskUnits="userSpaceOnUse"
            x="66"
            y="-30"
            width="298"
            height="299"
          >
            <path
              d="M162.94 -29.0244L66.3414 67.7193L267.351 268.428L363.95 171.684L162.94 -29.0244Z"
              fill="#2563EB"
            />
          </mask>
          <g mask={`url(#${mask1Id})`}>
            <path
              d="M226.593 58.7789C258.081 58.7789 283.606 84.3042 283.606 115.791V228.855H283.589C282.911 259.754 257.654 284.592 226.593 284.592H115.136C84.0749 284.592 58.8176 259.754 58.1397 228.855H58.1235V115.791C58.1235 84.3042 83.649 58.7792 115.136 58.7789H226.593ZM122.392 220.324H219.337V123.047H122.392V220.324Z"
              fill="#2563EB"
            />
          </g>
          <path
            d="M57.3962 45.3105L45.6097 56.979L269.556 283.189L281.343 271.52L57.3962 45.3105Z"
            fill="#F8FAFC"
          />
        </g>
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect width="340" height="340" rx="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}
