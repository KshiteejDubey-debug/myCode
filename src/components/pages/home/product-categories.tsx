import Link from 'next/link';
import { products } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { getImage } from '@/lib/image-helper';
import { Button } from '@/components/ui/button';

export function ProductCategories() {
  const categories = Array.from(new Set(products.map(p => p.category)))
    .map(category => {
      return products.find(p => p.category === category)!;
    });

  return (
    <section className="py-12 md:py-16 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">Our Product Range</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Explore our range of cleaning solutions, designed for a safe and hygienic home.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((product) => {
            const image = getImage(product.image);
            return (
              <Link href={`/products#${product.category.toLowerCase().replace(' ', '-')}`} key={product.id} className="group">
                <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                  <div className="aspect-square overflow-hidden relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col justify-between">
                    <h3 className="text-xl font-bold font-headline mb-2">{product.category}</h3>
                    <p className="text-sm text-muted-foreground">View Products &rarr;</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg">
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
