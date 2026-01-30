import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search temples, sevas..." }: SearchBarProps) {
  return (
    <div className="flex items-center gap-2 px-4">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="pl-10 h-11 bg-secondary border-0 rounded-xl focus-visible:ring-accent"
        />
      </div>
      <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl border-border">
        <SlidersHorizontal className="w-4 h-4" />
      </Button>
    </div>
  );
}
