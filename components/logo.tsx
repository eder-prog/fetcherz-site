interface LogoProps {
  className?: string
  showText?: boolean
}

export function Logo({ className = "h-8", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg 
        viewBox="0 0 50 60" 
        className="h-full w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="stripe1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E40AF"/>
            <stop offset="50%" stopColor="#2563EB"/>
            <stop offset="100%" stopColor="#3B82F6"/>
          </linearGradient>
          <linearGradient id="stripe2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E3A8A"/>
            <stop offset="50%" stopColor="#1D4ED8"/>
            <stop offset="100%" stopColor="#3B82F6"/>
          </linearGradient>
        </defs>
        {/* Top stripe - F top bar */}
        <polygon 
          points="8,5 45,5 38,15 8,15" 
          fill="url(#stripe1)"
        />
        {/* Middle stripe - F middle bar */}
        <polygon 
          points="8,18 35,18 28,28 8,28" 
          fill="url(#stripe2)"
        />
        {/* Vertical stem of F */}
        <polygon 
          points="8,5 8,45 16,45 16,15" 
          fill="url(#stripe1)"
        />
        {/* Bottom orange triangle accent */}
        <polygon 
          points="16,45 24,45 20,55" 
          fill="#F97316"
        />
      </svg>
      {showText && (
        <span className="text-lg font-semibold tracking-tight">
          <span className="text-blue-500">fetcher</span>
          <span className="text-sky-400">z</span>
        </span>
      )}
    </div>
  )
}
