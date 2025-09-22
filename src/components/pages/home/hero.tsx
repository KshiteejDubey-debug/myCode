import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getImage } from '@/lib/image-helper';

export function Hero() {
  const heroImage = getImage('hero-lifestyle');
  return (
    <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-white">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        className="object-cover"
        priority
        data-ai-hint={heroImage.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative container text-center z-10">
        <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
          Avershine — Trusted Hygiene for Every Home
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-200 drop-shadow-md">
          Effective, skin-friendly cleaners & handwashes made for Indian households. Request a sample today.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact?subject=Sample+Request">Request Sample</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/where-to-buy">Find Retailer</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
