import { InspirationItem } from "@/lib/types";
import { InspirationCard } from "./inspiration-card";

interface InspirationGridProps {
  items: InspirationItem[];
  onTagClick?: (tag: string) => void;
  favoritedItems?: Set<string>;
  onToggleFavorite?: (itemId: string) => void;
}

export function InspirationGrid({ 
  items, 
  onTagClick,
  favoritedItems,
  onToggleFavorite 
}: InspirationGridProps) {
  if (items.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-lg text-muted-foreground">No inspiration items found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <InspirationCard 
          key={item.id} 
          item={item} 
          onTagClick={onTagClick}
          isFavorite={favoritedItems?.has(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}