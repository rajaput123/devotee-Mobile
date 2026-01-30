import { Bell, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border safe-area-top">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-amber-600 flex items-center justify-center">
            {/* <span className="text-lg">🙏</span> */}
          </div>
          <div>
            <h1 className="font-serif text-lg font-semibold text-primary">Temple Seva</h1>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>Bangalore, Karnataka</span>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5 text-primary" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-saffron rounded-full" />
        </Button>
      </div>
    </header>
  );
}
