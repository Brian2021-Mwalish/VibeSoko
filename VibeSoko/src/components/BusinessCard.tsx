import { Link } from "react-router-dom";
import { MapPin, MessageCircle, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Business } from "@/data/mockData";

interface Props {
  business: Business;
}

const BusinessCard = ({ business }: Props) => (
  <Link
    to={`/business/${business.id}`}
    className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1"
  >
    <div className="relative h-48 overflow-hidden">
      <img
        src={business.image}
        alt={business.name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
      {business.featured && (
        <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground border-0">
          <Star className="mr-1 h-3 w-3" /> Featured
        </Badge>
      )}
    </div>

    <div className="p-5">
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
          {business.name}
        </h3>
      </div>

      <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
        {business.description}
      </p>

      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <MapPin className="h-3 w-3 text-primary" />
          {business.location}
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle className="h-3 w-3 text-secondary" />
          WhatsApp
        </span>
        <Badge variant="secondary" className="text-xs">
          {business.category}
        </Badge>
      </div>
    </div>
  </Link>
);

export default BusinessCard;
