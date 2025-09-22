import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';

export default function ProductsPage() {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <>
      <header className="bg-secondary/50 py-16">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Products</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A complete range of hygiene solutions for a clean and healthy home.
          </p>
        </div>
      </header>
      <main className="container py-16 space-y-16">
        {categories.map(category => (
          <section key={category} id={category.toLowerCase().replace(' ', '-')}>
            <h2 className="text-3xl font-bold font-headline mb-8 border-b-2 border-primary pb-2">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {products.filter(p => p.category === category).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
