export default function MosqueIllustration() {
  return (
    <div className="mosque-svg">
      <svg viewBox="0 0 300 280" width="320" height="300" className="max-w-full">
        <defs>
          <linearGradient id="gd1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#b8960c" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="gd2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8cc6e" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <rect x="50" y="180" width="200" height="80" rx="4" fill="url(#gd1)" opacity="0.15" />
        <rect x="60" y="185" width="180" height="70" rx="3" fill="none" stroke="url(#gd1)" strokeWidth="0.5" />
        <ellipse cx="150" cy="130" rx="65" ry="55" fill="url(#gd2)" />
        <ellipse cx="150" cy="130" rx="65" ry="55" fill="none" stroke="#d4af37" strokeWidth="1.5" />
        <circle cx="150" cy="78" r="8" fill="none" stroke="#d4af37" strokeWidth="1.5" />
        <circle cx="153" cy="78" r="6" fill="#0c1a2e" />
        <line x1="150" y1="65" x2="150" y2="70" stroke="#d4af37" strokeWidth="1.5" />
        <rect x="35" y="100" width="14" height="160" rx="2" fill="url(#gd1)" opacity="0.2" />
        <rect x="35" y="100" width="14" height="160" rx="2" fill="none" stroke="#d4af37" strokeWidth="0.8" />
        <ellipse cx="42" cy="100" rx="10" ry="14" fill="url(#gd2)" />
        <ellipse cx="42" cy="100" rx="10" ry="14" fill="none" stroke="#d4af37" strokeWidth="0.8" />
        <circle cx="42" cy="87" r="3" fill="#d4af37" opacity="0.6" />
        <rect x="251" y="100" width="14" height="160" rx="2" fill="url(#gd1)" opacity="0.2" />
        <rect x="251" y="100" width="14" height="160" rx="2" fill="none" stroke="#d4af37" strokeWidth="0.8" />
        <ellipse cx="258" cy="100" rx="10" ry="14" fill="url(#gd2)" />
        <ellipse cx="258" cy="100" rx="10" ry="14" fill="none" stroke="#d4af37" strokeWidth="0.8" />
        <circle cx="258" cy="87" r="3" fill="#d4af37" opacity="0.6" />
        <rect x="130" y="210" width="40" height="50" rx="20" fill="url(#gd1)" opacity="0.25" />
        <rect x="130" y="210" width="40" height="50" rx="20" fill="none" stroke="#d4af37" strokeWidth="1" />
        <rect x="85" y="200" width="18" height="28" rx="9" fill="none" stroke="#d4af37" strokeWidth="0.8" opacity="0.5" />
        <rect x="197" y="200" width="18" height="28" rx="9" fill="none" stroke="#d4af37" strokeWidth="0.8" opacity="0.5" />
        <circle cx="50" cy="40" r="1.5" fill="#d4af37" opacity="0.5" />
        <circle cx="250" cy="50" r="1" fill="#d4af37" opacity="0.4" />
        <circle cx="100" cy="25" r="1" fill="#d4af37" opacity="0.3" />
        <circle cx="220" cy="30" r="1.5" fill="#d4af37" opacity="0.4" />
      </svg>
    </div>
  );
}
