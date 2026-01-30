import { useState } from 'react';
import { mockTemples } from '@/data/mockData';
import { SearchBar } from '@/components/SearchBar';
import { TempleCard } from '@/components/TempleCard';
import { CategoryChips } from '@/components/CategoryChips';
import { Temple } from '@/types/temple';
import { MapPin, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ExploreScreenProps {
  onSelectTemple: (temple: Temple) => void;
}

export function ExploreScreen({ onSelectTemple }: ExploreScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Shiva', 'Vishnu', 'Devi', 'Ganesha', 'Hanuman'];

  const filteredTemples = mockTemples.filter(temple => 
    temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    temple.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    temple.deity.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-24 safe-area-top">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <h1 className="font-serif text-2xl font-bold text-foreground mb-1">Explore Temples</h1>
        <div className="flex items-center gap-1 text-muted-foreground text-sm">
          <MapPin className="w-4 h-4" />
          <span>Discover sacred places across India</span>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by temple, city, or deity..."
        />
      </div>

      {/* Categories */}
      <div className="mb-6">
        <CategoryChips 
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
      </div>

      {/* Results */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredTemples.length} temples found
          </p>
          <Button variant="ghost" size="sm">
            <Filter className="w-4 h-4 mr-1" />
            Filter
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredTemples.map((temple) => (
            <TempleCard 
              key={temple.id} 
              temple={temple}
              onClick={() => onSelectTemple(temple)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
