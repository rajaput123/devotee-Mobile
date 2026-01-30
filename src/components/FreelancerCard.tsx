import { Freelancer } from '@/types/temple';
import { Star, MapPin, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FreelancerCardProps {
  freelancer: Freelancer;
  onClick?: () => void;
  variant?: 'default' | 'compact';
}

export function FreelancerCard({ freelancer, onClick, variant = 'default' }: FreelancerCardProps) {
  if (variant === 'compact') {
    return (
      <button
        onClick={onClick}
        className="w-full p-4 bg-gradient-to-br from-card to-card/50 rounded-2xl border border-border/50 hover:border-accent/30 hover:shadow-lg transition-all text-left backdrop-blur-sm"
      >
        <div className="flex items-start gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center flex-shrink-0 shadow-sm">
            <span className="text-xl font-bold text-accent">
              {freelancer.name.charAt(0)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-foreground truncate mb-1">{freelancer.name}</h3>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <p className="text-sm text-muted-foreground truncate">{freelancer.service}</p>
            </div>
            {freelancer.rating && (
              <div className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-semibold text-foreground">{freelancer.rating}</span>
                {freelancer.reviewCount && (
                  <span className="text-xs text-muted-foreground">
                    ({freelancer.reviewCount})
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="w-72 flex-shrink-0 p-5 bg-gradient-to-br from-card via-card/95 to-card/90 rounded-2xl border border-border/50 hover:border-accent/30 hover:shadow-xl transition-all text-left backdrop-blur-sm group"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 via-accent/15 to-primary/20 flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform">
            <span className="text-3xl font-bold text-accent">
              {freelancer.name.charAt(0)}
            </span>
          </div>
          <div className="flex-1 min-w-0 pt-1">
            <h3 className="font-bold text-lg text-foreground truncate mb-1">{freelancer.name}</h3>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <p className="text-sm font-medium text-muted-foreground truncate">{freelancer.service}</p>
            </div>
            {freelancer.rating && (
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold text-foreground">{freelancer.rating}</span>
                {freelancer.reviewCount && (
                  <span className="text-xs text-muted-foreground">
                    ({freelancer.reviewCount} reviews)
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
        
        {freelancer.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {freelancer.description}
          </p>
        )}
        
        {freelancer.location && (
          <div className="flex items-center gap-2 pt-2 border-t border-border/50">
            <MapPin className="w-4 h-4 text-accent" />
            <span className="text-xs text-muted-foreground truncate">{freelancer.location}</span>
          </div>
        )}
      </div>
    </button>
  );
}

