import { Temple } from '@/types/temple';
import { Star, MapPin, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

import temple1 from '@/assets/temple-1.jpg';
import temple2 from '@/assets/temple-2.jpg';
import temple3 from '@/assets/temple-3.jpg';
import temple4 from '@/assets/temple-4.jpg';
import temple5 from '@/assets/temple-5.jpg';
import temple6 from '@/assets/temple-6.jpg';

const templeImages: Record<string, string> = {
  '1': temple1,
  '2': temple2,
  '3': temple3,
  '4': temple4,
  '5': temple5,
  '6': temple6,
};

interface TempleCardProps {
  temple: Temple;
  variant?: 'default' | 'compact' | 'featured';
  onClick?: () => void;
}

export function TempleCard({ temple, variant = 'default', onClick }: TempleCardProps) {
  const imageUrl = templeImages[temple.id] || temple1;

  if (variant === 'featured') {
    return (
      <div 
        onClick={onClick}
        className="relative h-48 w-72 flex-shrink-0 rounded-2xl overflow-hidden temple-card cursor-pointer group"
      >
        <img 
          src={imageUrl} 
          alt={temple.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-primary-foreground">
          <div className="flex items-center gap-1 mb-1">
            <Star className="w-3.5 h-3.5 fill-accent text-accent" />
            <span className="text-xs font-medium">{temple.rating}</span>
            <span className="text-xs opacity-80">({temple.reviewCount})</span>
          </div>
          <h3 className="font-serif font-semibold text-base leading-tight mb-1">{temple.name}</h3>
          <div className="flex items-center gap-1 text-xs opacity-90">
            <MapPin className="w-3 h-3" />
            <span>{temple.city}, {temple.state}</span>
          </div>
        </div>
        {temple.isPopular && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-saffron rounded-full">
            <span className="text-[10px] font-semibold text-saffron-foreground">Popular</span>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div 
        onClick={onClick}
        className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border/50 cursor-pointer hover:shadow-card transition-all duration-200"
      >
        <img 
          src={imageUrl} 
          alt={temple.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-serif font-semibold text-sm text-foreground truncate">{temple.name}</h3>
          <p className="text-xs text-muted-foreground mb-1">{temple.deity}</p>
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-0.5 text-accent">
              <Star className="w-3 h-3 fill-current" />
              <span className="font-medium">{temple.rating}</span>
            </div>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">{temple.distance}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={onClick}
      className="temple-card rounded-2xl overflow-hidden cursor-pointer"
    >
      <div className="relative h-40">
        <img 
          src={imageUrl} 
          alt={temple.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-card/90 backdrop-blur-sm rounded-full">
          <Star className="w-3.5 h-3.5 fill-accent text-accent" />
          <span className="text-xs font-semibold">{temple.rating}</span>
        </div>
        {temple.isPopular && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-saffron rounded-full">
            <span className="text-[10px] font-semibold text-saffron-foreground">Popular</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-serif font-semibold text-base text-foreground mb-1">{temple.name}</h3>
        <p className="text-sm text-muted-foreground mb-2">{temple.deity}</p>
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>{temple.city}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{temple.timings.morning.split(' - ')[0]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
