import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function DistributorCTA() {
  return (
    <section className="py-12 md:py-20 bg-primary/90 text-primary-foreground">
      <div className="container text-center">
        <h2 className="text-3xl font-bold font-headline">Become a Distributor</h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
          Join our network and bring trusted hygiene solutions to your community. We offer strong support and quality products.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" variant="secondary">
            <Link href="/contact?subject=Distributor+Inquiry">Partner With Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
