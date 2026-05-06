export function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 400 120" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* S Icon */}
      <g transform="translate(10, 10) scale(0.8)">
        {/* Top Blue Polygon */}
        <path 
          d="M40 0 L100 0 C110 0 115 10 110 18 L80 60 L20 60 C10 60 5 50 10 42 L40 0Z" 
          fill="url(#blueGradient)" 
        />
        {/* Bottom Green Polygon */}
        <path 
          d="M80 120 L20 120 C10 120 5 110 10 102 L40 60 L100 60 C110 60 115 70 110 78 L80 120Z" 
          fill="url(#greenGradient)" 
        />
        {/* Orange Swoosh */}
        <path 
          d="M-10 80 C 20 100, 80 80, 130 20 C 135 15, 140 20, 135 25 C 80 90, 20 110, -10 85 Z" 
          fill="#FF7A00" 
        />
      </g>

      {/* Text: SmartEdge */}
      <text 
        x="130" 
        y="65" 
        fontFamily="Outfit, sans-serif" 
        fontWeight="700" 
        fontSize="52" 
        fill="#1E50A0"
      >
        Smart<tspan fill="#00A0A0">Edge</tspan>
      </text>

      {/* Text: WEB SOLUTIONS */}
      <text 
        x="135" 
        y="95" 
        fontFamily="Inter, sans-serif" 
        fontWeight="500" 
        fontSize="18" 
        letterSpacing="0.3em" 
        fill="#666666"
      >
        WEB SOLUTIONS
      </text>

      {/* Gradients */}
      <defs>
        <linearGradient id="blueGradient" x1="0" y1="0" x2="100" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00A0FF" />
          <stop offset="1" stopColor="#1E50A0" />
        </linearGradient>
        <linearGradient id="greenGradient" x1="20" y1="60" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00D287" />
          <stop offset="1" stopColor="#007A50" />
        </linearGradient>
      </defs>
    </svg>
  );
}
