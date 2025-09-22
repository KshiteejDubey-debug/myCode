import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { products } from '@/lib/data';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function HowToUsePage() {
  return (
    <>
      <header className="bg-primary/90 text-primary-foreground py-20">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">How to Use & Safety</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
            Get the best results from your Avershine products while ensuring safety.
          </p>
        </div>
      </header>
      <main className="container py-16 space-y-16">
        {products.map(product => (
          <Card key={product.id} id={product.slug} className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">{product.name}</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-lg">How to Use</h3>
                <p className="text-muted-foreground">{product.description}</p>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-lg">Safety Information</h3>
                <div className="flex items-start gap-3 bg-destructive/10 p-4 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                  <p className="text-destructive/90 text-sm">
                    {product.safetyNotes}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Ingredients:</h4>
                  <p className="text-sm text-muted-foreground">{product.ingredients}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </main>
    </>
  );
}
