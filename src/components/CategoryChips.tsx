import { cn } from '@/lib/utils';

interface CategoryChipsProps {
  categories: string[];
  selected: string;
  onChange: (category: string) => void;
}

const categoryEmojis: Record<string, string> = {
  'All': '🕉️',
  'Archana': '🪷',
  'Abhishekam': '💧',
  'Homam': '🔥',
  'Darshan': '👁️',
  'Special': '✨',
};

export function CategoryChips({ categories, selected, onChange }: CategoryChipsProps) {
  return (
    <div className="flex gap-2 px-4 overflow-x-auto scrollbar-hide pb-1">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
            selected === category
              ? "bg-primary text-primary-foreground shadow-soft"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          {/* <span>{categoryEmojis[category] || '🙏'}</span> */}
          <span>{category}</span>
        </button>
      ))}
    </div>
  );
}
