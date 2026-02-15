import { Link } from "react-router-dom";
import type { Category } from "@/data/mockData";

interface Props {
  category: Category;
}

const CategoryCard = ({ category }: Props) => (
  <Link
    to={`/businesses?category=${category.id}`}
    className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1"
  >
    <span className="text-4xl">{category.icon}</span>
    <h3 className="font-display text-sm font-semibold text-foreground">{category.name}</h3>
    <span className="text-xs text-muted-foreground">{category.count} shops</span>
  </Link>
);

export default CategoryCard;
