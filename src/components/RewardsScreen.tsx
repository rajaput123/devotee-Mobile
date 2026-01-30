import { Sparkles, Gift, Crown, Trophy, Users, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function RewardsScreen() {
  const user = {
    credits: 2500,
    tier: 'Gold',
    nextTier: 'Platinum',
    pointsToNext: 1500,
    referrals: 8,
  };

  const rewards = [
    { id: 1, name: '₹100 off on next Seva', points: 500, image: '🎫' },
    { id: 2, name: 'Free Prasadam Delivery', points: 300, image: '🍱' },
    { id: 3, name: 'Priority Darshan Pass', points: 1000, image: '⭐' },
    { id: 4, name: '₹500 off on Special Puja', points: 2000, image: '✨' },
  ];

  const activities = [
    { action: 'Completed Seva at Tirupati', points: '+150', date: 'Today' },
    { action: 'Referred a friend', points: '+100', date: 'Yesterday' },
    { action: 'Shared experience', points: '+25', date: '2 days ago' },
    { action: 'Group booking bonus', points: '+200', date: '1 week ago' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="gold-gradient pt-12 pb-16 px-4 text-accent-foreground safe-area-top">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-6 h-6" />
          <h1 className="font-serif text-2xl font-bold">Rewards</h1>
        </div>

        {/* Points Card */}
        <div className="bg-background/10 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-80">Available Credits</p>
              <p className="text-4xl font-bold">{user.credits}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-amber-200">
                <Crown className="w-5 h-5" />
                <span className="font-semibold">{user.tier}</span>
              </div>
              <p className="text-xs opacity-80">{user.pointsToNext} pts to {user.nextTier}</p>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="h-2 bg-background/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-background/60 rounded-full transition-all"
              style={{ width: `${(user.credits / (user.credits + user.pointsToNext)) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="-mt-6 px-4">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button className="flex items-center gap-3 p-4 bg-card rounded-xl shadow-card border border-border">
            <div className="w-12 h-12 rounded-full bg-saffron/10 flex items-center justify-center">
              <Gift className="w-6 h-6 text-saffron" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground">Refer</p>
              <p className="text-xs text-muted-foreground">Earn 100 pts</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 bg-card rounded-xl shadow-card border border-border">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground">{user.referrals}</p>
              <p className="text-xs text-muted-foreground">Referrals</p>
            </div>
          </button>
        </div>

        {/* Redeem Rewards */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold text-foreground">Redeem Rewards</h2>
            <Button variant="ghost" size="sm" className="text-accent">
              View All <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2">
            {rewards.map((reward) => (
              <div 
                key={reward.id}
                className="flex-shrink-0 w-40 bg-card rounded-xl border border-border p-4"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-2xl mb-3">
                  {reward.image}
                </div>
                <p className="font-medium text-sm text-foreground mb-1 line-clamp-2">{reward.name}</p>
                <p className="text-xs text-accent font-semibold">{reward.points} pts</p>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  Redeem
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="font-serif text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            {activities.map((activity, i) => (
              <div 
                key={i}
                className={cn(
                  "flex items-center justify-between p-4",
                  i < activities.length - 1 && "border-b border-border"
                )}
              >
                <div>
                  <p className="font-medium text-sm text-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.date}</p>
                </div>
                <span className="text-sm font-semibold text-green-600">{activity.points}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
