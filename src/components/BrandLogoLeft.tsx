export const BrandLogoLeft = () => {
  return (
    <a href="/" aria-label="AquaSol — Calentadores de Agua" className="flex items-center gap-2.5 group flex-shrink-0">
      {/* Icon: sun + water drop */}
      <div className="relative w-9 h-9 rounded-xl bg-accent flex items-center justify-center shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Sun */}
          <circle cx="12" cy="8.5" r="3" fill="white" />
          <line x1="12" y1="2" x2="12" y2="3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="13.5" x2="12" y2="15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="5.5" y1="8.5" x2="7" y2="8.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="17" y1="8.5" x2="18.5" y2="8.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="7.4" y1="4.9" x2="8.45" y2="5.95" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15.55" y1="11.05" x2="16.6" y2="12.1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="16.6" y1="4.9" x2="15.55" y2="5.95" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="8.45" y1="11.05" x2="7.4" y2="12.1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          {/* Water drop */}
          <path d="M12 14.5C12 14.5 8.5 17.8 8.5 20.2C8.5 22.1 10.07 23.5 12 23.5C13.93 23.5 15.5 22.1 15.5 20.2C15.5 17.8 12 14.5 12 14.5Z" fill="white" opacity="0.95" />
        </svg>
      </div>

      {/* Brand name */}
      <div className="leading-none">
        <span className="block text-xl font-bold tracking-tight text-primary-foreground">
          AquaSol
        </span>
        <span className="block text-[10px] text-primary-foreground/55 font-medium tracking-widest uppercase mt-px">
          Calentadores de Agua
        </span>
      </div>
    </a>
  )
}