import React from 'react';
import { cn } from '@/lib/utils';

interface SaberLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official Saber Culinary Brand Mark
 * Fuses the signature Saber dual-blade + electric sky-blue horizon pill
 * with a sculpted restaurant cloche dome, specular sheen, and scarlet finial.
 */
export function SaberLogo({ className, size = 'md' }: SaberLogoProps) {
  const dimensions =
    size === 'sm'
      ? 'h-8 w-8 rounded-[10px]'
      : size === 'lg'
      ? 'h-11 w-11 rounded-[14px]'
      : 'h-9 w-9 rounded-[11px]';

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-ink-primary shadow-apple-sm ring-1 ring-inset ring-white/15',
        dimensions,
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 164 164"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Scarlet Culinary Cloche Finial Handle */}
        <path
          d="M 82 21 C 87.5 21, 91.5 25, 91.5 30 C 91.5 33.4, 89.2 36.2, 86.5 37.8 L 87 43.5 L 77 43.5 L 77.5 37.8 C 74.8 36.2, 72.5 33.4, 72.5 30 C 72.5 25, 76.5 21, 82 21 Z"
          fill="#F43F5E"
        />
        {/* Upper Culinary Cloche Dome (retaining Saber upper-blade sweep) */}
        <path
          d="M 26 87 C 28 53, 52 41, 82 41 C 112 41, 136 53, 138 87 C 110 92, 54 92, 26 87 Z"
          fill="#FFFFFF"
        />
        {/* Polished Metallic Cloche Highlight Arc */}
        <path
          d="M 45 75 C 49 61, 59 53, 71 50.5"
          stroke="#0C1E36"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Signature Saber Sky-Blue Horizon Pill / Serving Tray Rim */}
        <rect x="34" y="99" width="96" height="15" rx="7.5" fill="#38BDF8" />
        {/* Bottom Saber Curved Blade / Serving Platter Base */}
        <path
          d="M 20 122 C 52 115, 112 115, 144 122 C 122 143, 42 143, 20 122 Z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
  );
}
