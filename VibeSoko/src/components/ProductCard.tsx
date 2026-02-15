import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/data/mockData";

interface Props {
  product: Product;
  whatsapp: string;
  businessName: string;
}

const ProductCard = ({ product, whatsapp, businessName }: Props) => {
  const handleOrder = () => {
    const message = encodeURIComponent(
      `Hi ${businessName}, I'd like to order: ${product.name} (Ksh ${product.price.toLocaleString()})`
    );
    window.open(`https://wa.me/${whatsapp}?text=${message}`, "_blank");
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:shadow-card-hover">
      <div className="relative h-40 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        {!product.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/50">
            <Badge variant="destructive">Out of Stock</Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        <h4 className="font-display text-sm font-semibold text-foreground">{product.name}</h4>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{product.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-lg font-bold text-primary">
            Ksh {product.price.toLocaleString()}
          </span>
          <Button
            size="sm"
            onClick={handleOrder}
            disabled={!product.available}
            className="gap-1.5"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Order
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
