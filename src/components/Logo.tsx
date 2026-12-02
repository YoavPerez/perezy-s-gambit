import { useId } from 'react';

/**
 * The app mark: a crowned chess piece whose body is the letters Y and P side by side — the P's bowl rises out of
 * the Y's fork. The same shapes are used for the favicon (index.html) and the Android icons (assets/).
 */
export const LOGO_VIEWBOX = '70 105 510 820';
export const LOGO_SHAPES = {
  diamond: 'M315 115 L360 170 L315 225 L270 170 Z',
  crown: 'M170 220 Q260 190 315 265 Q370 190 462 218 Q418 262 405 325 H230 Q215 262 170 220 Z',
  y: 'M80 350 H210 L305 480 L318 500 V805 H170 C205 792 238 770 240 725 V560 Z',
  p: 'M270 425 C300 372 360 350 430 350 C512 350 570 392 570 452 C570 512 512 547 442 562 C405 570 385 588 382 622 V760 C385 787 420 798 462 805 H326 V592 C326 547 350 527 382 512 C432 492 505 482 505 452 C505 420 474 398 432 398 C385 398 345 432 318 500 Z',
  base: 'M90 905 C90 860 122 832 177 830 H448 C503 832 535 860 535 905 Q535 915 525 915 H100 Q90 915 90 905 Z',
};
const ASPECT = 510 / 820;

export function LogoMark({ height = 36, glow = true, className = '' }: { height?: number; glow?: boolean; className?: string }) {
  // Several marks can be on one page, so gradient ids must be unique.
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      height={height}
      width={height * ASPECT}
      className={`shrink-0 ${className}`}
      style={glow ? { filter: 'drop-shadow(0 0 5px rgba(192, 75, 234, .55))' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}y`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#8b45f5" />
          <stop offset="1" stopColor="#b44cf0" />
        </linearGradient>
        <linearGradient id={`${id}p`} x1="0" y1="0.2" x2="1" y2="0.6">
          <stop offset="0" stopColor="#b44ff2" />
          <stop offset="1" stopColor="#f45fc8" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8b45f5" />
          <stop offset="1" stopColor="#ea5fd6" />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d45cf0" />
          <stop offset="1" stopColor="#a14df0" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id}c)`} d={LOGO_SHAPES.diamond} />
      <path fill={`url(#${id}c)`} d={LOGO_SHAPES.crown} />
      <path fill={`url(#${id}y)`} d={LOGO_SHAPES.y} />
      <path fill={`url(#${id}p)`} d={LOGO_SHAPES.p} />
      <path fill={`url(#${id}b)`} d={LOGO_SHAPES.base} />
    </svg>
  );
}

/** "Perezy's" over "Gambit", the second word in the brand gradient. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`flex flex-col font-brand font-extrabold leading-[1.02] tracking-tight ${className}`}>
      <span className="text-white">Perezy’s</span>
      <span className="bg-gradient-to-r from-fuchsia-400 to-lotus-400 bg-clip-text text-transparent">Gambit</span>
    </span>
  );
}

/** Mark and wordmark side by side. */
export default function Logo({ height = 36, className = '' }: { height?: number; className?: string }) {
  return (
    <span className={`flex items-center gap-1.5 ${className}`}>
      <LogoMark height={height} className="sm:h-12 sm:w-[30px]" />
      <Wordmark className="text-[13px] sm:text-base" />
    </span>
  );
}
