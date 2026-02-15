import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ProductCard";
import { businesses } from "@/data/mockData";

const BusinessDetail = () => {
  const { id } = useParams();
  const business = businesses.find((b) => b.id === id);

  if (!business) {
    return (
      <div className="container flex flex-col items-center justify-center py-20">
        <h1 className="font-display text-2xl font-bold text-foreground">Business not found</h1>
        <Button variant="outline" className="mt-4" asChild>
          <Link to="/businesses">Back to shops</Link>
        </Button>
      </div>
    );
  }

  const whatsappLink = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    `Hi ${business.name}, I found you on Shop Eldoret Online!`
  )}`;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 overflow-hidden md:h-80">
        <img src={business.image} alt={business.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container">
            <Link
              to="/businesses"
              className="mb-4 inline-flex items-center gap-1 text-sm text-primary-foreground/80 hover:text-primary-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> Back to shops
            </Link>
            <h1 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">
              {business.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-primary-foreground/80">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" /> {business.location}
              </span>
              <Badge className="bg-accent text-accent-foreground border-0">{business.category}</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main */}
          <div className="lg:col-span-2">
            <h2 className="mb-2 font-display text-xl font-bold text-foreground">About</h2>
            <p className="mb-8 text-muted-foreground">{business.description}</p>

            <h2 className="mb-4 font-display text-xl font-bold text-foreground">
              Products & Services ({business.products.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {business.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  whatsapp={business.whatsapp}
                  businessName={business.name}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 className="mb-4 font-display text-lg font-bold text-foreground">Contact</h3>

              <Button className="mb-3 w-full gap-2" asChild>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Order via WhatsApp
                </a>
              </Button>

              <Button variant="outline" className="mb-3 w-full gap-2" asChild>
                <a href={`tel:${business.phone}`}>
                  <Phone className="h-4 w-4" />
                  Call Business
                </a>
              </Button>

              <Button variant="secondary" className="w-full gap-2" asChild>
                <a href={business.mapLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  View on Google Maps
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDetail;
