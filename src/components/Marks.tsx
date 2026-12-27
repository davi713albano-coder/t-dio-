import type { ReactNode } from 'react';

interface InlineCommandProps {
  children: ReactNode;
  tone?: 'light' | 'dark';
}

export function InlineCommand({ children, tone = 'light' }: InlineCommandProps) {
  if (tone === 'dark') {
    return (
      <span className="font-bold text-sun underline decoration-hair/80 decoration-2 underline-offset-4 whitespace-nowrap">
        {children}
      </span>
    );
  }
  return (
    <span className="font-bold text-navy bg-sun px-1.5 py-0.5 rounded-[7px_4px_7px_4px] border border-navy/25 whitespace-nowrap">
      {children}
    </span>
  );
}

export function StarMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden="true"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14 2.5L17.4 9.6L25.2 10.6L19.5 16L20.9 23.8L14 20.1L7.1 23.8L8.5 16L2.8 10.6L10.6 9.6L14 2.5Z"
        fill="#FFD45C"
        stroke="#16224F"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GenericAvatarSvg({
  accentColor,
  shirtColor,
  initials,
}: {
  accentColor: string;
  shirtColor: string;
  initials: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="w-14 h-14 shrink-0 rounded-full border-2 border-navy bg-paper"
    >
      <circle cx="32" cy="32" r="32" fill={accentColor} />
      <circle cx="32" cy="24" r="11" fill="#FFFFFF" stroke="#16224F" strokeWidth="2.5" />
      <path
        d="M13 56C15.5 44.5 22.8 39 32 39C41.2 39 48.5 44.5 51 56"
        fill={shirtColor}
        stroke="#16224F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text
        x="32"
        y="28.5"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="#16224F"
        fontFamily="Nunito, system-ui, sans-serif"
      >
        {initials}
      </text>
    </svg>
  );
}
