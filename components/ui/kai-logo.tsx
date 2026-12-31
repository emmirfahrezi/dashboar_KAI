import React from "react";
import { cn } from "@/lib/utils";

interface KaiLogoProps {
  /** "dark" renders white K/I on dark KAI Navy surfaces; "light" renders #2D2A70 K/I on white surfaces */
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Official PT Kereta Api Indonesia (Persero) 2020 Wordmark
 * Corporate colors: KAI Navy (#2D2A70) & KAI Orange (#F16623)
 */
export function KaiLogo({ variant = "dark", className }: KaiLogoProps) {
  const primaryColor = variant === "dark" ? "#FFFFFF" : "#2D2A70";
  const orangeColor = "#F16623";

  return (
    <svg
      viewBox="0 0 112 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-auto select-none", className)}
      role="img"
      aria-label="Logo PT Kereta Api Indonesia (Persero)"
    >
      {/* Letter K — slanted geometric corporate stroke */}
      <path
        d="M11.5 6H20.8L17.4 18.2L29.6 6H40.8L25.8 20.1L35.4 34H24.8L17.9 23.2L14.5 26.3L12.3 34H3L11.5 6Z"
        fill={primaryColor}
      />

      {/* Letter A — iconic KAI Orange (#F16623) slanted apex with dynamic rail swoosh */}
      <path
        d="M55.6 6H65.4L73.6 34H63.8L62.1 27.6H49.2L45.1 34H35.5L55.6 6ZM59.9 20.4L58.4 14.2L53.2 20.4H59.9Z"
        fill={orangeColor}
      />
      {/* Dynamic rail accent curve cutting across the A crossbar */}
      <path
        d="M44.2 23.4C51.4 20.7 61.8 19.6 74.2 20.4L72.6 24.4C61.8 23.6 52.6 24.2 42.6 26.4L44.2 23.4Z"
        fill={orangeColor}
      />

      {/* Letter I — slanted matching corporate stroke */}
      <path
        d="M84.8 6H94.4L85.9 34H76.3L84.8 6Z"
        fill={primaryColor}
      />

      {/* Subtle KAI Orange speed-rail underline accent */}
      <path
        d="M3 37.2H71.5L70.4 39.6H2.2L3 37.2Z"
        fill={orangeColor}
      />
    </svg>
  );
}
