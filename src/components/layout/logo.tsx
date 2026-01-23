import { Rocket } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ textColorClass }: { textColorClass?: string }) {
  const CustomLogo = () => (
    <div className={cn('relative h-9 w-9 flex items-center justify-center', textColorClass)}>
      <svg viewBox="0 0 24 24" className="absolute h-full w-full">
        <defs>
          <path
            id="hexagon"
            d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
          />
          <clipPath id="hexagon-clip">
            <use href="#hexagon" />
          </clipPath>
        </defs>
        <use
          href="#hexagon"
          strokeWidth="2"
          stroke="currentColor"
          fill="transparent"
        />
        <g clipPath="url(#hexagon-clip)">
          <rect
            x="0"
            y="13"
            width="24"
            height="11"
            className="text-destructive"
            fill="currentColor"
          />
        </g>
      </svg>
      <Rocket className="relative h-5 w-5 text-destructive-foreground" />
    </div>
  );

  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 rounded-md text-lg font-bold focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        textColorClass || 'text-primary'
      )}
    >
      <CustomLogo />
      <span className="hidden sm:inline-block font-headline">
        Quake Technology inc
      </span>
    </Link>
  );
}
