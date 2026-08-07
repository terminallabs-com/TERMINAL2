import React from "react";

interface LogoIconProps {
  className?: string;
  size?: number;
}

export default function LogoIcon({ className = "w-9 h-9", size }: LogoIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logo-teal-gradient" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F8B8D" />
          <stop offset="50%" stopColor="#12A0A0" />
          <stop offset="100%" stopColor="#2FA7A6" />
        </linearGradient>
      </defs>

      {/* Diamond Perimeter Lines */}
      <path
        d="M 24 6 L 40 24 L 24 42 L 8 24 Z"
        stroke="url(#logo-teal-gradient)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Internal Connection Lines */}
      <path
        d="M 8 24 L 24 24"
        stroke="url(#logo-teal-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 24 6 L 24 42"
        stroke="url(#logo-teal-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Outer Diamond Corner Nodes */}
      <circle cx="24" cy="6" r="4.2" fill="url(#logo-teal-gradient)" />
      <circle cx="40" cy="24" r="4.2" fill="url(#logo-teal-gradient)" />
      <circle cx="24" cy="42" r="4.2" fill="url(#logo-teal-gradient)" />
      <circle cx="8" cy="24" r="4.2" fill="url(#logo-teal-gradient)" />

      {/* Mid-edge Edge Nodes */}
      <circle cx="16" cy="15" r="3.6" fill="url(#logo-teal-gradient)" />
      <circle cx="32" cy="15" r="3.6" fill="url(#logo-teal-gradient)" />
      <circle cx="16" cy="33" r="3.6" fill="url(#logo-teal-gradient)" />
      <circle cx="32" cy="33" r="3.6" fill="url(#logo-teal-gradient)" />

      {/* Prominent Center Node */}
      <circle cx="24" cy="24" r="5.5" fill="url(#logo-teal-gradient)" />
    </svg>
  );
}
