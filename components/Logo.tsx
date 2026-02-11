'use client';

export default function Logo() {
  return (
    <div className="relative w-10 h-10 group cursor-pointer">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>

        {/* Network nodes and connections */}
        {/* Connecting lines */}
        <line x1="25" y1="25" x2="50" y2="40" stroke="#3b82f6" strokeWidth="2" opacity="0.5" className="group-hover:opacity-0.8 transition-opacity duration-300" />
        <line x1="25" y1="25" x2="30" y2="60" stroke="#3b82f6" strokeWidth="2" opacity="0.5" className="group-hover:opacity-0.8 transition-opacity duration-300" />
        <line x1="50" y1="40" x2="75" y2="30" stroke="#3b82f6" strokeWidth="2" opacity="0.5" className="group-hover:opacity-0.8 transition-opacity duration-300" />
        <line x1="50" y1="40" x2="70" y2="65" stroke="#3b82f6" strokeWidth="2" opacity="0.5" className="group-hover:opacity-0.8 transition-opacity duration-300" />
        <line x1="30" y1="60" x2="50" y2="75" stroke="#3b82f6" strokeWidth="2" opacity="0.5" className="group-hover:opacity-0.8 transition-opacity duration-300" />
        <line x1="70" y1="65" x2="50" y2="75" stroke="#3b82f6" strokeWidth="2" opacity="0.5" className="group-hover:opacity-0.8 transition-opacity duration-300" />
        <line x1="75" y1="30" x2="70" y2="65" stroke="#3b82f6" strokeWidth="2" opacity="0.5" className="group-hover:opacity-0.8 transition-opacity duration-300" />

        {/* Data nodes with pulse animation */}
        {/* Top left node */}
        <circle cx="25" cy="25" r="6" fill="url(#logoGradient)" className="group-hover:r-7 transition-all duration-300">
          <animate attributeName="r" values="6;7;6" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="25" cy="25" r="3" fill="#f8f9fa" />

        {/* Center node */}
        <circle cx="50" cy="40" r="6" fill="url(#logoGradient)" className="group-hover:r-7 transition-all duration-300">
          <animate attributeName="r" values="6;7;6" dur="2s" begin="0.3s" repeatCount="indefinite" />
        </circle>
        <circle cx="50" cy="40" r="3" fill="#f8f9fa" />

        {/* Top right node */}
        <circle cx="75" cy="30" r="6" fill="url(#logoGradient)" className="group-hover:r-7 transition-all duration-300">
          <animate attributeName="r" values="6;7;6" dur="2s" begin="0.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="75" cy="30" r="3" fill="#f8f9fa" />

        {/* Left bottom node */}
        <circle cx="30" cy="60" r="6" fill="url(#logoGradient)" className="group-hover:r-7 transition-all duration-300">
          <animate attributeName="r" values="6;7;6" dur="2s" begin="0.9s" repeatCount="indefinite" />
        </circle>
        <circle cx="30" cy="60" r="3" fill="#f8f9fa" />

        {/* Right bottom node */}
        <circle cx="70" cy="65" r="6" fill="url(#logoGradient)" className="group-hover:r-7 transition-all duration-300">
          <animate attributeName="r" values="6;7;6" dur="2s" begin="1.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="70" cy="65" r="3" fill="#f8f9fa" />

        {/* Center bottom node */}
        <circle cx="50" cy="75" r="6" fill="url(#logoGradient)" className="group-hover:r-7 transition-all duration-300">
          <animate attributeName="r" values="6;7;6" dur="2s" begin="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="50" cy="75" r="3" fill="#f8f9fa" />
      </svg>
    </div>
  );
}
