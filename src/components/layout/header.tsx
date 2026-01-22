'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Logo } from './logo';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLink = ({
    href,
    label,
    mobile = false,
  }: {
    href: string;
    label: string;
    mobile?: boolean;
  }) => {
    const isActive = pathname === href;
    const useDarkText = isScrolled || mobile;
    return (
      <Link
        href={href}
        className={cn(
          'font-medium transition-colors',
          isActive
            ? useDarkText
              ? 'text-primary'
              : 'text-primary-foreground'
            : useDarkText
            ? 'text-muted-foreground'
            : 'text-primary-foreground/80',
          useDarkText ? 'hover:text-primary' : 'hover:text-primary-foreground',
          mobile
            ? 'block w-full rounded-md p-3 text-lg hover:bg-muted'
            : 'rounded-md px-3 py-2 text-sm'
        )}
      >
        {label}
      </Link>
    );
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        isScrolled
          ? 'border-b bg-background/95 backdrop-blur-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Logo
          textColorClass={
            isScrolled ? 'text-primary' : 'text-primary-foreground'
          }
        />

        <nav className="hidden items-center space-x-2 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            className={cn(
              'hidden sm:inline-flex',
              !isScrolled &&
                'border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary'
            )}
          >
            <Link href="/request-website">Request a Website</Link>
          </Button>
          <Button
            asChild
            className="bg-cta text-cta-foreground hover:bg-cta/90"
          >
            <Link href="/contact">Free Consultation</Link>
          </Button>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    !isScrolled &&
                      'text-primary-foreground hover:bg-white/10 hover:text-primary-foreground'
                  )}
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>
                    <Logo />
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-8 grid gap-4">
                  {navLinks.map((link) => (
                    <NavLink key={link.href} {...link} mobile />
                  ))}
                  <Button asChild size="lg" className="mt-4">
                    <Link href="/request-website">Request a Website</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
