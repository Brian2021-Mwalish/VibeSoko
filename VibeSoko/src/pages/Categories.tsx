import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/mockData";

const Categories = () => (
  <div className="container py-8">
    <h1 className="mb-2 font-display text-3xl font-bold text-foreground">All Categories</h1>
    <p className="mb-8 text-muted-foreground">Browse businesses by category</p>
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {categories.map((cat) => (
        <CategoryCard key={cat.id} category={cat} />
      ))}
    </div>
  </div>
);

export default Categories;
