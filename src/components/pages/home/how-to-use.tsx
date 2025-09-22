import { howToUseSteps } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function HowToUse() {
  return (
    <section className="py-12 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">Simple Steps to a Cleaner Home</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Using Avershine products is as easy as 1-2-3.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {howToUseSteps.map((step, index) => (
            <Card key={index} className="text-center border-2 border-transparent hover:border-primary hover:shadow-lg transition-all">
              <CardHeader>
                <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                  <step.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-2 font-headline">{step.title}</CardTitle>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
