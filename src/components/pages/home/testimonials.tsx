import { testimonials } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';

export function Testimonials() {
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">What Our Partners Say</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            We're proud to build trust with households and businesses across India.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-secondary/50 border-0 shadow-sm">
              <CardContent className="p-6">
                <blockquote className="text-foreground">
                  <p className="italic">"{testimonial.quote}"</p>
                  <footer className="mt-4">
                    <cite className="font-semibold not-italic">{testimonial.author}</cite>
                    {testimonial.company && (
                      <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                    )}
                  </footer>
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
