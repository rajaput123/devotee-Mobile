import { Seva } from '@/types/temple';
import { Clock, Users, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SevaCardProps {
  seva: Seva;
  onBook?: () => void;
}

const categoryIcons: Record<string, string> = {
  archana: '🪷',
  abhishekam: '💧',
  homam: '🔥',
  darshan: '👁️',
  special: '✨',
};

const categoryColors: Record<string, string> = {
  archana: 'bg-pink-100 text-pink-700',
  abhishekam: 'bg-blue-100 text-blue-700',
  homam: 'bg-orange-100 text-orange-700',
  darshan: 'bg-purple-100 text-purple-700',
  special: 'bg-amber-100 text-amber-700',
};

export function SevaCard({ seva, onBook }: SevaCardProps) {
  const availabilityPercent = (seva.currentBookings / seva.maxBookings) * 100;
  const remainingSlots = seva.maxBookings - seva.currentBookings;
  
  return (
    <div className="temple-card p-4 rounded-xl">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn(
              "text-xs font-medium px-2 py-0.5 rounded-full capitalize",
              categoryColors[seva.category]
            )}>
              {categoryIcons[seva.category]} {seva.category}
            </span>
            {seva.availability === 'limited' && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-saffron/10 text-saffron">
                <Flame className="w-3 h-3 inline mr-0.5" />
                Filling Fast
              </span>
            )}
          </div>
          <h3 className="font-serif font-semibold text-foreground mb-1">{seva.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{seva.description}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-lg font-bold text-primary">₹{seva.price}</div>
          <div className="text-xs text-muted-foreground">per person</div>
        </div>
      </div>
      
      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          <span>{seva.duration}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-3.5 h-3.5" />
          <span>{remainingSlots} slots left</span>
        </div>
      </div>

      {/* Availability bar */}
      <div className="mb-4">
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all duration-500",
              availabilityPercent > 80 ? "bg-saffron" : 
              availabilityPercent > 50 ? "bg-accent" : "bg-green-500"
            )}
            style={{ width: `${availabilityPercent}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {seva.timings.slice(0, 3).map((time, i) => (
            <span key={i} className="text-xs px-2 py-1 bg-secondary rounded-md text-secondary-foreground">
              {time}
            </span>
          ))}
          {seva.timings.length > 3 && (
            <span className="text-xs px-2 py-1 text-muted-foreground">
              +{seva.timings.length - 3} more
            </span>
          )}
        </div>
        <Button variant="gold" size="sm" onClick={onBook}>
          Book Now
        </Button>
      </div>
    </div>
  );
}
