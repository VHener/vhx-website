export function NeuralBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>

      <div className="absolute inset-0 opacity-20">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.05" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Grid of connection lines */}
          <line x1="10%" y1="15%" x2="25%" y2="30%" stroke="url(#connectionGradient)" strokeWidth="1.5" opacity="0.6">
            <animate attributeName="opacity" values="0.3;0.8;0.3" dur="4s" repeatCount="indefinite" />
          </line>
          <line x1="25%" y1="30%" x2="40%" y2="20%" stroke="url(#connectionGradient)" strokeWidth="1.5" opacity="0.5">
            <animate attributeName="opacity" values="0.2;0.7;0.2" dur="5s" repeatCount="indefinite" />
          </line>
          <line x1="40%" y1="20%" x2="60%" y2="35%" stroke="url(#connectionGradient)" strokeWidth="1.5" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3.5s" repeatCount="indefinite" />
          </line>
          <line x1="60%" y1="35%" x2="75%" y2="25%" stroke="url(#connectionGradient)" strokeWidth="1.5" opacity="0.5">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4.5s" repeatCount="indefinite" />
          </line>
          <line x1="75%" y1="25%" x2="90%" y2="40%" stroke="url(#connectionGradient)" strokeWidth="1.5" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3s" repeatCount="indefinite" />
          </line>

          {/* Vertical connections */}
          <line x1="25%" y1="30%" x2="25%" y2="60%" stroke="url(#connectionGradient)" strokeWidth="1" opacity="0.3">
            <animate attributeName="opacity" values="0.1;0.5;0.1" dur="6s" repeatCount="indefinite" />
          </line>
          <line x1="60%" y1="35%" x2="60%" y2="65%" stroke="url(#connectionGradient)" strokeWidth="1" opacity="0.3">
            <animate attributeName="opacity" values="0.1;0.5;0.1" dur="5.5s" repeatCount="indefinite" />
          </line>

          {/* Bottom connections */}
          <line x1="15%" y1="70%" x2="35%" y2="75%" stroke="url(#connectionGradient)" strokeWidth="1.5" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="4s" repeatCount="indefinite" />
          </line>
          <line x1="35%" y1="75%" x2="55%" y2="70%" stroke="url(#connectionGradient)" strokeWidth="1.5" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3.5s" repeatCount="indefinite" />
          </line>
          <line x1="55%" y1="70%" x2="80%" y1="80%" stroke="url(#connectionGradient)" strokeWidth="1.5" opacity="0.3">
            <animate attributeName="opacity" values="0.1;0.5;0.1" dur="5s" repeatCount="indefinite" />
          </line>

          {/* Nodes at intersections */}
          <circle cx="10%" cy="15%" r="3" fill="hsl(var(--primary))" opacity="0.6" filter="url(#glow)">
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="25%" cy="30%" r="4" fill="hsl(var(--primary))" opacity="0.7" filter="url(#glow)">
            <animate attributeName="opacity" values="0.5;0.9;0.5" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="40%" cy="20%" r="3" fill="hsl(var(--primary))" opacity="0.6" filter="url(#glow)">
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="60%" cy="35%" r="4" fill="hsl(var(--primary))" opacity="0.7" filter="url(#glow)">
            <animate attributeName="opacity" values="0.5;0.9;0.5" dur="4.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="75%" cy="25%" r="3" fill="hsl(var(--primary))" opacity="0.6" filter="url(#glow)">
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="90%" cy="40%" r="3" fill="hsl(var(--primary))" opacity="0.5" filter="url(#glow)">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="5s" repeatCount="indefinite" />
          </circle>

          {/* Additional nodes */}
          <circle cx="25%" cy="60%" r="3" fill="hsl(var(--primary))" opacity="0.5" filter="url(#glow)">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="60%" cy="65%" r="3" fill="hsl(var(--primary))" opacity="0.5" filter="url(#glow)">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="15%" cy="70%" r="2" fill="hsl(var(--primary))" opacity="0.4" filter="url(#glow)">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="5s" repeatCount="indefinite" />
          </circle>
          <circle cx="35%" cy="75%" r="3" fill="hsl(var(--primary))" opacity="0.5" filter="url(#glow)">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="55%" cy="70%" r="3" fill="hsl(var(--primary))" opacity="0.5" filter="url(#glow)">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="80%" cy="80%" r="2" fill="hsl(var(--primary))" opacity="0.4" filter="url(#glow)">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3.5s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
    </div>
  )
}
