export function SystemArchitectureVisual() {
  return (
    <div className="relative w-full h-full">
      <svg viewBox="0 0 400 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
          </linearGradient>
          <filter id="cardGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines between layers */}
        <g opacity="0.3" stroke="hsl(var(--primary))" strokeWidth="1.5">
          <line x1="200" y1="80" x2="120" y2="140">
            <animate attributeName="opacity" values="0.2;0.5;0.2" dur="3s" repeatCount="indefinite" />
          </line>
          <line x1="200" y1="80" x2="200" y2="140">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2.5s" repeatCount="indefinite" />
          </line>
          <line x1="200" y1="80" x2="280" y2="140">
            <animate attributeName="opacity" values="0.2;0.5;0.2" dur="3.5s" repeatCount="indefinite" />
          </line>
          <line x1="120" y1="180" x2="200" y2="240">
            <animate attributeName="opacity" values="0.2;0.5;0.2" dur="4s" repeatCount="indefinite" />
          </line>
          <line x1="200" y1="180" x2="200" y2="240">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3s" repeatCount="indefinite" />
          </line>
          <line x1="280" y1="180" x2="200" y2="240">
            <animate attributeName="opacity" values="0.2;0.5;0.2" dur="3.5s" repeatCount="indefinite" />
          </line>
        </g>

        {/* Top layer - Client */}
        <g transform="translate(150, 40)">
          <rect width="100" height="40" rx="8" fill="url(#cardGradient)" filter="url(#cardGlow)">
            <animate attributeName="opacity" values="0.8;1;0.8" dur="4s" repeatCount="indefinite" />
          </rect>
          <text x="50" y="25" textAnchor="middle" fontSize="12" fill="currentColor" fontWeight="600">
            Frontend
          </text>
        </g>

        {/* Middle layer - Services */}
        <g transform="translate(70, 140)">
          <rect width="80" height="40" rx="6" fill="url(#cardGradient)" opacity="0.8" filter="url(#cardGlow)">
            <animate attributeName="opacity" values="0.6;0.9;0.6" dur="3.5s" repeatCount="indefinite" />
          </rect>
          <text x="40" y="25" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="500">
            API
          </text>
        </g>

        <g transform="translate(160, 140)">
          <rect width="80" height="40" rx="6" fill="url(#cardGradient)" opacity="0.8" filter="url(#cardGlow)">
            <animate attributeName="opacity" values="0.6;0.9;0.6" dur="3s" repeatCount="indefinite" />
          </rect>
          <text x="40" y="25" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="500">
            Business
          </text>
        </g>

        <g transform="translate(250, 140)">
          <rect width="80" height="40" rx="6" fill="url(#cardGradient)" opacity="0.8" filter="url(#cardGlow)">
            <animate attributeName="opacity" values="0.6;0.9;0.6" dur="4s" repeatCount="indefinite" />
          </rect>
          <text x="40" y="25" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="500">
            Analytics
          </text>
        </g>

        {/* Bottom layer - Data */}
        <g transform="translate(150, 240)">
          <rect width="100" height="40" rx="8" fill="url(#cardGradient)" filter="url(#cardGlow)">
            <animate attributeName="opacity" values="0.8;1;0.8" dur="3.5s" repeatCount="indefinite" />
          </rect>
          <text x="50" y="25" textAnchor="middle" fontSize="12" fill="currentColor" fontWeight="600">
            Database
          </text>
        </g>

        {/* Animated data flow particles */}
        <circle r="3" fill="hsl(var(--primary))" opacity="0.8">
          <animateMotion dur="4s" repeatCount="indefinite">
            <mpath href="#dataPath1" />
          </animateMotion>
        </circle>

        <circle r="2" fill="hsl(var(--primary))" opacity="0.6">
          <animateMotion dur="3s" repeatCount="indefinite" begin="1s">
            <mpath href="#dataPath2" />
          </animateMotion>
        </circle>

        <path id="dataPath1" d="M 200 80 L 200 140 L 200 240" opacity="0" />
        <path id="dataPath2" d="M 200 80 L 120 140 L 200 240" opacity="0" />
      </svg>

      {/* Label */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <div className="text-xs text-muted-foreground font-medium text-center">Arquitetura Escalável</div>
      </div>
    </div>
  )
}
