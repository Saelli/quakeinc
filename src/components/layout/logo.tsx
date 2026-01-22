import { Rocket } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-lg font-bold text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md"
    >
      <div className="bg-primary text-primary-foreground p-2 rounded-md">
        <Rocket className="h-5 w-5" />
      </div>
      <span className="hidden sm:inline-block font-headline">
        LaunchPad Websites
      </span>
    </Link>
  );
}
