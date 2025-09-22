import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/types';
import { getImage } from '@/lib/image-helper';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = getImage(product.image);

  return (
    <Card className="group overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/products/${product.slug}`} className="block aspect-square overflow-hidden relative">
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={image.imageHint}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          <CardTitle className="mb-2 font-headline text-xl leading-tight">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-2">{product.tagline}</p>
        </div>
        <div className="mt-4">
          <Button asChild className="w-full">
            <Link href={`/products/${product.slug}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
