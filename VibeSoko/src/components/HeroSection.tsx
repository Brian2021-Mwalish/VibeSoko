import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-marketplace.jpg";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/businesses?search=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Eldoret marketplace" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/40" />
      </div>

      <div className="container relative z-10 py-24 md:py-36">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm">
            <MapPin className="h-4 w-4" />
            Eldoret, Kenya
          </div>

          <h1 className="mb-4 font-display text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl">
            Discover Local{" "}
            <span className="text-accent">Businesses</span>{" "}
            Near You
          </h1>

          <p className="mb-8 text-lg text-primary-foreground/80">
            Shop from hundreds of SMEs in Langas, Huruma, Pioneer, Kimumu and more.
            Order via WhatsApp and support your community.
          </p>

          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shops, products, or categories..."
                className="w-full rounded-xl border-0 bg-card py-4 pl-12 pr-4 text-foreground shadow-elevated placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="rounded-xl px-8 py-4 font-semibold shadow-elevated"
            >
              Search
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
