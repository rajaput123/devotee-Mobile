import { useState } from 'react';
import { FamilyMember } from '@/types/temple';
import { mockFamilyMembers } from '@/data/mockData';
import { User, Plus, ChevronRight, Edit2, Award, Calendar, Ticket, Gift, Crown, Users, Settings, LogOut, HelpCircle, Bell, Building2, UsersRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface ProfileScreenProps {
  onOpenFamilyTree?: () => void;
  onOpenGroupPlanner?: () => void;
  onOpenGroups?: () => void;
}

export function ProfileScreen({ onOpenFamilyTree, onOpenGroupPlanner, onOpenGroups }: ProfileScreenProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'family' | 'history'>('profile');

  const user = {
    name: 'Ramesh Kumar',
    phone: '+91 98765 43210',
    email: 'ramesh.kumar@email.com',
    tier: 'Gold',
    credits: 2500,
    totalVisits: 45,
  };

  const handleLogout = () => {
    localStorage.removeItem('temple_seva_auth');
    window.location.reload();
  };

  const handleEditProfile = () => {
    toast({
      title: "Edit Profile",
      description: "Profile editing will be available soon.",
    });
  };

  const handleMyBookings = () => {
    toast({
      title: "My Bookings",
      description: "View your bookings in the Bookings tab.",
    });
  };

  const handleNotifications = () => {
    toast({
      title: "Notifications",
      description: "Notification settings will be available soon.",
    });
  };

  const handleRedeemCredits = () => {
    toast({
      title: "Redeem Credits",
      description: `You have ${user.credits} credits available for redemption.`,
    });
  };

  const handleSettings = () => {
    toast({
      title: "Settings",
      description: "Settings will be available soon.",
    });
  };

  const handleHelp = () => {
    toast({
      title: "Help & Support",
      description: "Contact us at support@templeseva.app",
    });
  };

  const handleReferEarn = () => {
    const referralLink = "https://templeseva.app/refer/ramesh123";
    if (navigator.share) {
      navigator.share({
        title: 'Join Temple Seva',
        text: 'Join me on Temple Seva and get 500 credits! Use my referral link:',
        url: referralLink,
      });
    } else {
      navigator.clipboard.writeText(referralLink);
      toast({
        title: "Referral Link Copied!",
        description: "Share this link with friends to earn credits.",
      });
    }
  };

  const handleMyRewards = () => {
    toast({
      title: "My Rewards",
      description: "View your rewards in the Rewards tab.",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Profile Header */}
      <div className="sacred-gradient pt-12 pb-20 px-4 text-primary-foreground safe-area-top">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center border-2 border-primary-foreground/30">
            <User className="w-10 h-10" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold">{user.name}</h1>
            <p className="text-sm opacity-90">{user.phone}</p>
            <div className="flex items-center gap-1 mt-1">
              <Crown className="w-4 h-4 text-amber-300" />
              <span className="text-sm font-medium text-amber-300">{user.tier} Devotee</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4">
          <div className="flex-1 bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{user.credits}</p>
            <p className="text-xs opacity-80">Credits</p>
          </div>
          <div className="flex-1 bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{user.totalVisits}</p>
            <p className="text-xs opacity-80">Temple Visits</p>
          </div>
          <div className="flex-1 bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">12</p>
            <p className="text-xs opacity-80">Sevas Done</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="-mt-8 px-4">
        <div className="flex gap-2 bg-card rounded-xl p-1 shadow-card">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'family', label: 'Family', icon: Users },
            { id: 'history', label: 'History', icon: Calendar },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'profile' | 'family' | 'history')}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all",
                activeTab === tab.id 
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {activeTab === 'profile' && (
          <div className="animate-fade-in space-y-4">
            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={onOpenGroups}
                className="flex flex-col items-center gap-2 p-4 bg-card rounded-xl border border-border hover:shadow-card transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <UsersRound className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm font-medium text-foreground">My Groups</span>
              </button>
              <button 
                onClick={onOpenFamilyTree}
                className="flex flex-col items-center gap-2 p-4 bg-card rounded-xl border border-border hover:shadow-card transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <User className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm font-medium text-foreground">Family Tree</span>
              </button>
              <button 
                onClick={handleReferEarn}
                className="flex flex-col items-center gap-2 p-4 bg-card rounded-xl border border-border hover:shadow-card transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm font-medium text-foreground">Refer & Earn</span>
              </button>
              <button 
                onClick={handleMyRewards}
                className="flex flex-col items-center gap-2 p-4 bg-card rounded-xl border border-border hover:shadow-card transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm font-medium text-foreground">My Rewards</span>
              </button>
            </div>

            {/* Menu Items */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              {[
                { icon: User, label: 'Edit Profile', desc: 'Update your details', action: handleEditProfile },
                { icon: Ticket, label: 'My Bookings', desc: 'View all bookings', action: handleMyBookings },
                { icon: Bell, label: 'Notifications', desc: 'Manage notifications', action: handleNotifications },
                { icon: Gift, label: 'Redeem Credits', desc: `${user.credits} credits available`, action: handleRedeemCredits },
              ].map((item, i) => (
                <button 
                  key={item.label}
                  onClick={item.action}
                  className={cn(
                    "w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors",
                    i < 3 && "border-b border-border"
                  )}
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              ))}
            </div>

            {/* Settings & Help */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              {[
                { icon: Settings, label: 'Settings', action: handleSettings },
                { icon: HelpCircle, label: 'Help & Support', action: handleHelp },
                { icon: LogOut, label: 'Logout', danger: true, action: handleLogout },
              ].map((item, i) => (
                <button 
                  key={item.label}
                  onClick={item.action}
                  className={cn(
                    "w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors",
                    i < 2 && "border-b border-border"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    item.danger ? "bg-destructive/10" : "bg-secondary"
                  )}>
                    <item.icon className={cn(
                      "w-5 h-5",
                      item.danger ? "text-destructive" : "text-primary"
                    )} />
                  </div>
                  <span className={cn(
                    "font-medium flex-1 text-left",
                    item.danger ? "text-destructive" : "text-foreground"
                  )}>{item.label}</span>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'family' && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-lg font-semibold text-foreground">Family Members</h2>
              <Button variant="gold" size="sm" onClick={onOpenFamilyTree}>
                <Plus className="w-4 h-4 mr-1" /> Add
              </Button>
            </div>

            <div className="space-y-3">
              {mockFamilyMembers.map((member) => (
                <div 
                  key={member.id}
                  className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{member.relationship}</p>
                    {member.gotra && (
                      <p className="text-xs text-accent">Gotra: {member.gotra}</p>
                    )}
                  </div>
                  <Button variant="ghost" size="icon" onClick={onOpenFamilyTree}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={onOpenFamilyTree}
            >
              View Full Family Tree
            </Button>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="animate-fade-in">
            <h2 className="font-serif text-lg font-semibold text-foreground mb-4">Temple Visits</h2>
            
            <div className="space-y-4">
              {[
                { temple: 'Sri Venkateswara Temple', seva: 'VIP Darshan', date: 'Jan 15, 2024', status: 'completed' },
                { temple: 'Meenakshi Temple', seva: 'Abhishekam', date: 'Dec 28, 2023', status: 'completed' },
                { temple: 'Siddhivinayak Temple', seva: 'Archana', date: 'Dec 10, 2023', status: 'completed' },
              ].map((visit, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{visit.temple}</p>
                    <p className="text-sm text-muted-foreground">{visit.seva}</p>
                    <p className="text-xs text-accent">{visit.date}</p>
                  </div>
                  <div className="px-2 py-1 bg-green-100 rounded-full">
                    <span className="text-xs font-medium text-green-700 capitalize">{visit.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
