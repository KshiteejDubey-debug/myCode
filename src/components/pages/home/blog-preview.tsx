import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { getImage } from '@/lib/image-helper';
import { Button } from '@/components/ui/button';

export function BlogPreview() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">Tips & Guides</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            From our blog: insights on maintaining a clean and healthy home.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestPosts.map((post) => {
            const image = getImage(post.imageUrl);
            return (
              <Link href={`/blog/${post.slug}`} key={post.id} className="group">
                <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                  <div className="aspect-video overflow-hidden relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
                      <h3 className="text-lg font-bold font-headline mb-2 leading-tight">{post.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                    </div>
                    <p className="text-sm text-primary font-semibold mt-4">Read More &rarr;</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/blog">Visit Our Blog</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
