import { useState } from 'react';
import { Temple, Seva } from '@/types/temple';
import { mockSevas, gotraOptions, rashiOptions, nakshatraOptions } from '@/data/mockData';
import { ArrowLeft, Star, MapPin, Clock, Calendar, ChevronRight, Users, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SevaCard } from './SevaCard';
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

interface TempleDetailProps {
  temple: Temple;
  onBack: () => void;
  onBookSeva: (seva: Seva) => void;
}

export function TempleDetail({ temple, onBack, onBookSeva }: TempleDetailProps) {
  const [isLiked, setIsLiked] = useState(false);
  const templeSevas = mockSevas.filter(s => s.templeId === temple.id);
  const imageUrl = templeImages[temple.id] || temple1;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Image */}
      <div className="relative h-72">
        <img 
          src={imageUrl} 
          alt={temple.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Top Nav */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 safe-area-top">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onBack}
            className="bg-card/80 backdrop-blur-sm rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsLiked(!isLiked)}
            className="bg-card/80 backdrop-blur-sm rounded-full"
          >
            <Heart className={cn(
              "w-5 h-5 transition-colors",
              isLiked && "fill-saffron text-saffron"
            )} />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="-mt-12 relative">
        <div className="bg-background rounded-t-3xl px-4 pt-6 pb-4">
          {/* Temple Info */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="font-serif text-2xl font-bold text-foreground mb-1">{temple.name}</h1>
              <p className="text-muted-foreground">{temple.deity}</p>
            </div>
            {/* <div className="flex items-center gap-1 px-3 py-1.5 bg-accent/10 rounded-full">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="font-semibold text-accent">{temple.rating}</span>
            </div> */}
          </div>

          {/* Quick Info */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{temple.city}, {temple.state}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{temple.reviewCount.toLocaleString()}+ visits</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="font-serif text-lg font-semibold text-foreground mb-2">About Temple</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">{temple.description}</p>
          </div>

          {/* Timings */}
          <div className="mb-6 p-4 bg-secondary/50 rounded-xl">
            <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" />
              Temple Timings
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Morning</p>
                <p className="text-sm font-medium text-foreground">{temple.timings.morning}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Evening</p>
                <p className="text-sm font-medium text-foreground">{temple.timings.evening}</p>
              </div>
            </div>
          </div>

          {/* Sevas Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-lg font-semibold text-foreground">Available Sevas</h2>
              <Button variant="ghost" size="sm" className="text-accent">
                View All <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              {templeSevas.length > 0 ? (
                templeSevas.map((seva) => (
                  <SevaCard 
                    key={seva.id} 
                    seva={seva}
                    onBook={() => onBookSeva(seva)}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No sevas available at this time</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
