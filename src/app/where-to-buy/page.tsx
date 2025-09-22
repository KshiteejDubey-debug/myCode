import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WhereToBuyPage() {
  const distributors = [
    { city: "Mumbai", name: "Hygiene Supplies Co.", phone: "+91 98765 43210" },
    { city: "Delhi", name: "Capital Cleaners", phone: "+91 91234 56789" },
    { city: "Bangalore", name: "South India Distributors", phone: "+91 87654 32109" },
    { city: "Chennai", name: "Coastal Trading", phone: "+91 76543 21098" },
  ];

  return (
    <>
      <header className="bg-secondary/50 py-16">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Where to Buy</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Find Avershine products at a retailer or distributor near you.
          </p>
        </div>
      </header>
      <main className="container py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold font-headline mb-6">Our Distributors</h2>
            <div className="space-y-6">
              {distributors.map(dist => (
                <Card key={dist.city}>
                  <CardContent className="p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{dist.city}</p>
                      <p className="text-sm text-muted-foreground">{dist.name}</p>
                    </div>
                    <p className="text-sm font-medium">{dist.phone}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <Card className="bg-primary/5 text-center">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Can't Find a Store?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  We are rapidly expanding our network. Contact us and we'll help you find our products.
                </p>
                <Button asChild>
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-accent/10 text-center">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-accent-foreground">Become a Distributor</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  Interested in partnering with us? Join our growing network of distributors across India.
                </p>
                <Button asChild variant="secondary">
                  <Link href="/contact?subject=Distributor+Inquiry">Inquire Now</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
