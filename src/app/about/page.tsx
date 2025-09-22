import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getImage } from '@/lib/image-helper';

export default function AboutPage() {
  const aboutImage = getImage('about-us-image');

  return (
    <div className="bg-background">
      <header className="bg-primary/90 text-primary-foreground py-20">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">About Avershine</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
            Dedicated to bringing hygiene and well-being into every Indian home.
          </p>
        </div>
      </header>

      <main className="container py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-headline font-bold mb-4">Our Story</h2>
            <p className="text-muted-foreground mb-4">
              Avershine was founded with a simple mission: to provide high-quality, effective, and affordable home hygiene products for modern Indian households. We saw a need for cleaners that were not only tough on germs but also gentle on skin and safe for families.
            </p>
            <p className="text-muted-foreground">
              From our state-of-the-art manufacturing facility, we combine scientific research with an understanding of our customers' daily needs. Every product we create is dermatologically tested, environmentally conscious, and proudly made in India.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
              data-ai-hint={aboutImage.imageHint}
            />
          </div>
        </div>

        <Card className="mt-16 bg-secondary/50 border-0">
          <CardHeader>
            <CardTitle className="font-headline text-center text-3xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center max-w-3xl mx-auto text-lg text-muted-foreground">
              To be the most trusted brand in home hygiene by consistently delivering products that offer superior performance, safety, and value, while contributing positively to our communities and the environment.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
