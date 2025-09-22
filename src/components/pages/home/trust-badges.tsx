import { Card, CardContent } from '@/components/ui/card';
import { trustBadges } from '@/lib/data';

export function TrustBadges() {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {trustBadges.map((badge, index) => (
            <Card key={index} className="text-center shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col items-center gap-4">
                <badge.icon className="h-10 w-10 text-primary" />
                <span className="font-semibold text-foreground">{badge.text}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
