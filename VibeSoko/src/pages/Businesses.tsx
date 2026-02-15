import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BusinessCard from "@/components/BusinessCard";
import { businesses, categories, locations } from "@/data/mockData";

const Businesses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialCategory = searchParams.get("category") || "";

  const [query, setQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLocation, setSelectedLocation] = useState("All Areas");

  const filtered = useMemo(() => {
    return businesses.filter((b) => {
      const matchesSearch =
        !query ||
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = !selectedCategory || b.category === selectedCategory;
      const matchesLocation =
        selectedLocation === "All Areas" || b.location === selectedLocation;
      return matchesSearch && matchesCategory && matchesLocation;
    });
  }, [query, selectedCategory, selectedLocation]);

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Browse Shops</h1>
        <p className="mt-1 text-muted-foreground">
          Discover local businesses across Eldoret
        </p>
      </div>

      {/* Search */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search businesses..."
            className="w-full rounded-xl border border-input bg-card py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Category:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedCategory === "" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setSelectedCategory("")}
          >
            All
          </Badge>
          {categories.map((cat) => (
            <Badge
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.icon} {cat.name}
            </Badge>
          ))}
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">Area:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {locations.map((loc) => (
            <Badge
              key={loc}
              variant={selectedLocation === loc ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedLocation(loc)}
            >
              {loc}
            </Badge>
          ))}
        </div>
      </div>

      {/* Results */}
      <p className="mb-4 text-sm text-muted-foreground">{filtered.length} businesses found</p>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((biz) => (
            <BusinessCard key={biz.id} business={biz} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-semibold text-foreground">No businesses found</p>
          <p className="mt-1 text-sm text-muted-foreground">Try adjusting your filters</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setQuery("");
              setSelectedCategory("");
              setSelectedLocation("All Areas");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default Businesses;
