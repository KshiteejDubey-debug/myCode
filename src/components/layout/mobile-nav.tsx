'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { navLinks } from '@/lib/data';
import AvershineLogo from '@/components/icons/avershine-logo';

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" className="md:hidden" aria-label="Open menu">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <Link
          href="/"
          className="flex items-center"
          onClick={() => setOpen(false)}
        >
          <AvershineLogo className="h-6 w-auto text-primary" />
        </Link>
        <div className="my-4 flex flex-col h-[calc(100vh-8rem)] pb-10 pl-6 justify-between">
          <div className="flex flex-col space-y-3">
            {navLinks.map(
              (item) =>
                item.href && (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-lg font-medium text-foreground/80 hover:text-primary"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
            )}
          </div>
          <div className="">
            <Button asChild className="w-full">
                <Link href="/contact" onClick={() => setOpen(false)}>Request a Quote</Link>
            </Button>
         </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
