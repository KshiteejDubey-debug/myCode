import Link from "next/link";
import { Facebook, Twitter, Instagram } from "lucide-react";
import AvershineLogo from "@/components/icons/avershine-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <AvershineLogo className="h-8 w-auto text-primary" />
            <p className="text-sm text-muted-foreground">
              Trusted Hygiene for Every Home.
            </p>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5 hover:text-primary" /></Link>
              <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5 hover:text-primary" /></Link>
              <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5 hover:text-primary" /></Link>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold font-headline">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products/gentle-liquid-handwash" className="text-muted-foreground hover:text-primary">Handwash</Link></li>
              <li><Link href="/products/power-toilet-cleaner" className="text-muted-foreground hover:text-primary">Toilet Cleaner</Link></li>
              <li><Link href="/products/multi-surface-cleaner" className="text-muted-foreground hover:text-primary">Surface Cleaner</Link></li>
              <li><Link href="/products/eco-refill-pouch" className="text-muted-foreground hover:text-primary">Refills</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold font-headline">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
              <li><Link href="/policies" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold font-headline">Newsletter</h4>
            <p className="text-sm text-muted-foreground">Stay up to date with our latest news and products.</p>
            <form className="flex space-x-2">
              <Input type="email" placeholder="Your email" className="max-w-xs flex-1 bg-background" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>
      <Separator />
      <div className="container py-4 text-center text-sm text-muted-foreground">
        © {currentYear} Avershine. All rights reserved.
      </div>
    </footer>
  );
}
