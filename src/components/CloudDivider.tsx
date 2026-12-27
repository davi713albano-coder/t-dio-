interface CloudDividerProps {
  /** Color of the section sitting ABOVE this divider (used as SVG background) */
  topColor: string;
  /** Color of the section sitting BELOW this divider (used as cloud fill) */
  bottomColor: string;
  /** Variant picks a distinct scalloped silhouette per section transition */
  variant?: 'gentle' | 'puffy' | 'sleepy' | 'wavy';
  /** Optional transparent top so it can overlap directly on top of a hero illustration */
  transparentTop?: boolean;
  className?: string;
}

const CLOUD_PATHS: Record<NonNullable<CloudDividerProps['variant']>, string> = {
  gentle:
    'M0,58 C45,28 96,24 148,46 C192,16 254,10 318,38 C368,6 444,10 500,40 C556,14 624,18 676,44 C732,12 806,8 872,38 C928,12 1002,16 1054,44 C1110,16 1188,12 1252,40 C1306,18 1384,22 1440,48 L1440,96 L0,96 Z',
  puffy:
    'M0,48 C58,14 128,16 184,48 C232,12 316,6 376,42 C424,16 492,16 544,44 C612,8 696,12 752,46 C810,12 886,16 942,46 C1004,10 1094,10 1152,44 C1212,16 1286,18 1344,46 C1382,28 1414,28 1440,42 L1440,96 L0,96 Z',
  sleepy:
    'M0,62 C78,24 166,22 246,52 C320,16 420,16 498,48 C578,12 678,14 756,50 C834,18 932,18 1008,52 C1086,16 1188,16 1264,48 C1324,24 1386,28 1440,56 L1440,96 L0,96 Z',
  wavy:
    'M0,52 C68,20 150,24 218,54 C282,18 362,14 432,46 C496,20 582,18 652,48 C722,12 818,16 886,48 C954,18 1044,18 1112,50 C1180,16 1272,14 1340,44 C1380,28 1414,32 1440,48 L1440,96 L0,96 Z',
};

export function CloudDivider({
  topColor,
  bottomColor,
  variant = 'gentle',
  transparentTop = false,
  className = '',
}: CloudDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${className}`}
      style={{ backgroundColor: transparentTop ? 'transparent' : topColor }}
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="block w-full h-12 sm:h-16 md:h-[76px] -mb-px"
      >
        <path d={CLOUD_PATHS[variant]} fill={bottomColor} />
      </svg>
    </div>
  );
}
