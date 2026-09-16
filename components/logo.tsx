import React from "react";

interface LogoProps {
  variant?: "full" | "mark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZES = {
  sm:  { mark: 28, tagSize: 9,  nameSize: 13, gap: 8 },
  md:  { mark: 36, tagSize: 10, nameSize: 15, gap: 10 },
  lg:  { mark: 48, tagSize: 11, nameSize: 18, gap: 12 },
  xl:  { mark: 72, tagSize: 14, nameSize: 26, gap: 16 },
};

export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.18)}
      viewBox="0 0 40 47"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Shield outer shape: angular, flat-topped hexagon pointing down */}
      <path
        d="M20 2L37 8.5V27C37 36 29.5 43 20 45C10.5 43 3 36 3 27V8.5L20 2Z"
        fill="rgba(190,30,30,0.12)"
        stroke="#BE1E1E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Inner shield: refined inset */}
      <path
        d="M20 7L32 12V26C32 32.5 26.5 38 20 40C13.5 38 8 32.5 8 26V12L20 7Z"
        fill="rgba(190,30,30,0.06)"
        stroke="rgba(190,30,30,0.3)"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
      {/* Sentinel mark: vertical bar */}
      <line x1="20" y1="15" x2="20" y2="35" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85"/>
      {/* Sentinel mark: horizontal crossbar positioned at 38% from top, slightly above center */}
      <line x1="13" y1="21" x2="27" y2="21" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeOpacity="0.85"/>
      {/* Small cap on top of vertical bar, reads it read as a person/guard figure */}
      <circle cx="20" cy="13.5" r="2" fill="white" fillOpacity="0.75"/>
    </svg>
  );
}

export default function Logo({ variant = "full", size = "md", className = "" }: LogoProps) {
  const s = SIZES[size];

  if (variant === "mark") {
    return <LogoMark size={s.mark} className={className} />;
  }

  return (
    <div className={`flex items-center ${className}`} style={{ gap: s.gap }}>
      <LogoMark size={s.mark} />
      <div className="flex flex-col justify-center leading-none">
        <span
          className="font-black tracking-[0.10em] text-white"
          style={{ fontSize: s.nameSize, letterSpacing: "0.10em" }}
        >
          SENTINEL
        </span>
        <span
          className="font-medium tracking-[0.20em] text-muted"
          style={{ fontSize: s.tagSize, letterSpacing: "0.22em", marginTop: 2 }}
        >
          SECURITY SOLUTIONS
        </span>
      </div>
    </div>
  );
}
