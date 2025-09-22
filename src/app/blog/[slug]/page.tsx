import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/data';
import Image from 'next/image';
import { getImage } from '@/lib/image-helper';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const image = getImage(post.imageUrl);

  return (
    <article className="bg-background">
      <header className="relative h-[40vh] min-h-[300px] w-full flex items-end text-white py-12">
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={image.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
        <div className="relative container z-10">
          <p className="text-lg text-slate-200">{post.date}</p>
          <h1 className="text-4xl md:text-5xl font-headline font-bold drop-shadow-lg mt-2">
            {post.title}
          </h1>
        </div>
      </header>
      <main className="container py-16">
        <div className="max-w-3xl mx-auto">
          <Button asChild variant="ghost" className="mb-8">
            <Link href="/blog"><ArrowLeft className="mr-2 h-4 w-4"/>Back to Blog</Link>
          </Button>

          <div className="prose prose-lg max-w-none text-foreground">
            <p className="lead text-xl text-muted-foreground">{post.excerpt}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.</p>
            <p>Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor.</p>
            <Card className="my-8 bg-secondary/50 border-primary/20 border-l-4">
              <CardContent className="p-6">
                <p className="italic text-foreground/80">This is a placeholder content. In a real blog, you would have the full article here, potentially fetched from a CMS.</p>
              </CardContent>
            </Card>
            <p>Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Fusce ac turpis quis ligula lacinia aliquet. Mauris ipsum. Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh. Quisque volutpat condimentum velit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nam nec ante. Sed lacinia, urna non tincidunt mattis, tortor neque adipiscing diam, a cursus ipsum ante quis turpis.</p>
          </div>
        </div>
      </main>
    </article>
  );
}
