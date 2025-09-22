import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/data';
import { getImage } from '@/lib/image-helper';
import { Download } from 'lucide-react';

export function FeaturedProduct() {
  const featuredProduct = products.find(p => p.slug === 'gentle-liquid-handwash');

  if (!featuredProduct) return null;

  const image = getImage(featuredProduct.image);

  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <Image
              src={image.imageUrl}
              alt={image.description}
              width={600}
              height={600}
              className="w-full h-auto object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
          <div className="space-y-4">
            <span className="text-sm font-bold uppercase text-primary">Featured Product</span>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">{featuredProduct.name}</h2>
            <p className="text-lg text-muted-foreground">{featuredProduct.description}</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg">
                <Link href={`/products/${featuredProduct.slug}`}>Learn More</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#">
                  <Download className="mr-2 h-4 w-4" />
                  Download Product Sheet
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
