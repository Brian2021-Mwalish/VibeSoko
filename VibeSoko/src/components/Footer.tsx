import { Link } from "react-router-dom";
import { ShoppingBag, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <span className="font-display text-lg font-bold text-foreground">
              Shop<span className="text-primary">Eldoret</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Empowering local businesses in Eldoret with digital storefronts.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Quick Links</h4>
          <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/businesses" className="hover:text-primary transition-colors">Browse Shops</Link>
            <Link to="/categories" className="hover:text-primary transition-colors">Categories</Link>
          </nav>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Areas</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            {["Langas", "Huruma", "Pioneer", "Kimumu", "Annex"].map((a) => (
              <span key={a} className="flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {a}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Contact</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Phone className="h-3 w-3" /> +254 700 000 000</span>
            <span className="flex items-center gap-2"><Mail className="h-3 w-3" /> info@shopeldoret.co.ke</span>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © 2026 Shop Eldoret Online. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
