import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/data';
import { getImage } from '@/lib/image-helper';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, AlertCircle, Download, ArrowLeft } from 'lucide-react';
import { ContactForm } from '@/components/forms/contact-form';
import { Separator } from '@/components/ui/separator';
import { Suspense } from 'react';

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

function ContactFormWrapper() {
  return (
    <Suspense fallback={<div>Loading form...</div>}>
      <ContactForm />
    </Suspense>
  )
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const image = getImage(product.image);

  return (
    <div className="bg-background">
      <header className="bg-secondary/50 py-12">
        <div className="container">
          <Button asChild variant="ghost" className="mb-4 -ml-4">
            <Link href="/products"><ArrowLeft className="mr-2 h-4 w-4"/>Back to Products</Link>
          </Button>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                data-ai-hint={image.imageHint}
              />
            </div>
            <div className="space-y-4">
              <span className="text-sm font-bold uppercase text-muted-foreground">{product.category}</span>
              <h1 className="text-4xl md:text-5xl font-bold font-headline">{product.name}</h1>
              <p className="text-xl text-muted-foreground">{product.tagline}</p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg">
                  <a href="#request-sample">Request Sample</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#">
                    <Download className="mr-2 h-4 w-4" />
                    Download Sheet
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <Card>
              <CardHeader><CardTitle className="font-headline">Product Details</CardTitle></CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">{product.description}</p>
                <ul className="space-y-3">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="font-headline">Safety & Ingredients</CardTitle></CardHeader>
              <CardContent>
                <div className="flex items-start gap-3 bg-destructive/10 p-4 rounded-lg mb-6">
                  <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                  <p className="text-destructive/90 text-sm">
                    <strong>Safety First:</strong> {product.safetyNotes}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Ingredients:</h4>
                  <p className="text-sm text-muted-foreground">{product.ingredients}</p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-1" id="request-sample">
            <Card className="sticky top-24 shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">Request a Sample</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-6">Interested in this product? Fill out the form below to request a sample.</p>
                <ContactFormWrapper />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
