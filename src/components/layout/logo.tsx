import { Zap } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ textColorClass }: { textColorClass?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 rounded-md text-lg font-bold focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        textColorClass || 'text-primary'
      )}
    >
      <div className="rounded-md bg-primary p-2 text-primary-foreground">
        <Zap className="h-5 w-5" />
      </div>
      <span className="hidden sm:inline-block font-headline">
        Quake Technology
      </span>
    </Link>
  );
}
