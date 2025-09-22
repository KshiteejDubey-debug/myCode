import Link from 'next/link';
import { Button } from '@/components/ui/button';
import AvershineLogo from '@/components/icons/avershine-logo';
import { navLinks } from '@/lib/data';
import { MobileNav } from './mobile-nav';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="bg-primary text-primary-foreground py-1 text-center text-sm font-medium">
        <p>Free samples for retailers — <Link href="/contact" className="underline underline-offset-4">Contact us</Link></p>
      </div>
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <AvershineLogo className="h-6 w-auto text-primary" />
          </Link>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild className="hidden md:inline-flex">
            <Link href="/contact">Request a Quote</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
