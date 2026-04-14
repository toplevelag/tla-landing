type LogoProps = {
  width?: number
  height?: number
}

export function Logo({ width = 210, height = 46 }: LogoProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 210 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="29" width="7" height="13" rx="2" fill="#7B35D9" />
      <rect x="12" y="20" width="7" height="22" rx="2" fill="#9B5EFF" />
      <rect x="22" y="11" width="7" height="31" rx="2" fill="#C084FC" />
      <text
        fontFamily="Syne,sans-serif"
        fontSize="20"
        fontWeight="800"
        letterSpacing="-0.5"
      >
        <tspan x="38" y="32" fill="white">
          TOP
        </tspan>
        <tspan fill="#9B5EFF"> LEVEL</tspan>
      </text>
      <text
        x="38"
        y="44"
        fontFamily="Syne,sans-serif"
        fontSize="8"
        fontWeight="500"
        fill="rgba(255,255,255,0.5)"
        textLength="100"
        lengthAdjust="spacing"
      >
        AGENCY
      </text>
    </svg>
  )
}
