import { CATEGORY_STYLE, type Category } from "@/lib/places";
import { cn } from "@/lib/utils";

export function CategoryTag({ category, className }: { category: Category; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold text-primary-foreground", CATEGORY_STYLE[category].bg, className)}>
      {category}
    </span>
  );
}
