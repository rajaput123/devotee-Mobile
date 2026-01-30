import { Calendar, QrCode, MapPin, Clock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function BookingsScreen() {
  const bookings = [
    {
      id: '1',
      temple: 'Sri Venkateswara Temple',
      seva: 'VIP Darshan',
      date: 'Feb 15, 2024',
      time: '7:00 AM',
      status: 'upcoming',
      bookingId: 'TS-2024-123456',
    },
    {
      id: '2',
      temple: 'Meenakshi Temple',
      seva: 'Abhishekam',
      date: 'Feb 20, 2024',
      time: '5:30 AM',
      status: 'upcoming',
      bookingId: 'TS-2024-123457',
    },
    {
      id: '3',
      temple: 'Siddhivinayak Temple',
      seva: 'Archana',
      date: 'Jan 28, 2024',
      time: '8:00 AM',
      status: 'completed',
      bookingId: 'TS-2024-123450',
    },
  ];

  const statusColors: Record<string, string> = {
    upcoming: 'bg-accent/10 text-accent',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-destructive/10 text-destructive',
  };

  return (
    <div className="min-h-screen bg-background pb-24 safe-area-top">
      {/* Header */}
      <div className="px-4 py-6">
        <h1 className="font-serif text-2xl font-bold text-foreground mb-1">My Bookings</h1>
        <p className="text-muted-foreground">Manage your temple seva bookings</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-4 mb-4">
        {['Upcoming', 'Completed', 'Cancelled'].map((tab, i) => (
          <button
            key={tab}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all",
              i === 0 
                ? "bg-primary text-primary-foreground" 
                : "bg-secondary text-secondary-foreground"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="px-4 space-y-4">
        {bookings.map((booking) => (
          <div 
            key={booking.id}
            className="bg-card rounded-2xl border border-border overflow-hidden"
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className={cn(
                    "text-xs font-medium px-2 py-1 rounded-full capitalize",
                    statusColors[booking.status]
                  )}>
                    {booking.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-mono">{booking.bookingId}</p>
              </div>

              <h3 className="font-serif font-semibold text-lg text-foreground mb-1">{booking.temple}</h3>
              <p className="text-muted-foreground mb-4">{booking.seva}</p>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{booking.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{booking.time}</span>
                </div>
              </div>
            </div>

            {booking.status === 'upcoming' && (
              <div className="border-t border-border p-3 bg-secondary/30 flex items-center justify-between">
                <Button variant="ghost" size="sm" className="text-accent">
                  <QrCode className="w-4 h-4 mr-1" />
                  Show QR
                </Button>
                <Button variant="ghost" size="sm">
                  View Details <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State would go here */}
    </div>
  );
}
