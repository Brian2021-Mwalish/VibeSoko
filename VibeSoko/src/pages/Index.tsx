import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import BusinessCard from "@/components/BusinessCard";
import { categories, businesses } from "@/data/mockData";

const Index = () => {
  const featured = businesses.filter((b) => b.featured);

  return (
    <>
      <HeroSection />

      {/* Categories */}
      <section className="container py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground">Browse Categories</h2>
            <p className="mt-1 text-muted-foreground">Find exactly what you need</p>
          </div>
          <Link to="/categories" className="hidden text-sm font-medium text-primary hover:underline sm:block">
            View all <ArrowRight className="ml-1 inline h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-muted/50 py-16">
        <div className="container">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground">Featured Businesses</h2>
              <p className="mt-1 text-muted-foreground">Top-rated shops in Eldoret</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/businesses">
                See all shops <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20 text-center">
        <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
          Own a Business in Eldoret?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          Join hundreds of local businesses already reaching more customers online. Start with a free listing today.
        </p>
        <Button size="lg" className="mt-8 rounded-xl px-8 font-semibold">
          List Your Business — It's Free
        </Button>
      </section>
    </>
  );
};

export default Index;
