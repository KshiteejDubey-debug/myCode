import { Hero } from '@/components/pages/home/hero';
import { TrustBadges } from '@/components/pages/home/trust-badges';
import { ProductCategories } from '@/components/pages/home/product-categories';
import { FeaturedProduct } from '@/components/pages/home/featured-product';
import { HowToUse } from '@/components/pages/home/how-to-use';
import { Testimonials } from '@/components/pages/home/testimonials';
import { DistributorCTA } from '@/components/pages/home/distributor-cta';
import { BlogPreview } from '@/components/pages/home/blog-preview';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <ProductCategories />
      <FeaturedProduct />
      <HowToUse />
      <Testimonials />
      <DistributorCTA />
      <BlogPreview />
    </>
  );
}
