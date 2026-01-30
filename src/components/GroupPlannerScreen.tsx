import { useState } from 'react';
import { ArrowLeft, Plus, Users, Calendar, MapPin, Share2, Check, Clock, IndianRupee, ChevronRight, UserPlus, Building2, User, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockTemples } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface GroupMember {
  id: string;
  name: string;
  phone: string;
  status: 'confirmed' | 'pending' | 'declined';
  paid: boolean;
}

interface GroupPlan {
  id: string;
  name: string;
  templeId: string;
  date: string;
  sevaName?: string;
  members: GroupMember[];
  totalAmount: number;
  createdBy: string;
  status: 'planning' | 'confirmed' | 'completed';
}

const mockPlans: GroupPlan[] = [
  {
    id: 'gp1',
    name: 'Family Tirupati Visit',
    templeId: '1',
    date: '2024-02-15',
    sevaName: 'VIP Darshan',
    members: [
      { id: 'm1', name: 'Ramesh Kumar', phone: '+91 98765 43210', status: 'confirmed', paid: true },
      { id: 'm2', name: 'Lakshmi Devi', phone: '+91 98765 43211', status: 'confirmed', paid: true },
      { id: 'm3', name: 'Suresh Kumar', phone: '+91 98765 43212', status: 'pending', paid: false },
      { id: 'm4', name: 'Priya Kumar', phone: '+91 98765 43213', status: 'pending', paid: false },
    ],
    totalAmount: 2000,
    createdBy: 'Ramesh Kumar',
    status: 'planning',
  },
  {
    id: 'gp2',
    name: 'Office Pilgrimage',
    templeId: '5',
    date: '2024-03-01',
    sevaName: 'Ganga Aarti',
    members: [
      { id: 'm5', name: 'Rahul Sharma', phone: '+91 99999 11111', status: 'confirmed', paid: true },
      { id: 'm6', name: 'Amit Patel', phone: '+91 99999 22222', status: 'confirmed', paid: true },
      { id: 'm7', name: 'Neha Singh', phone: '+91 99999 33333', status: 'confirmed', paid: true },
    ],
    totalAmount: 1500,
    createdBy: 'Rahul Sharma',
    status: 'confirmed',
  },
];

interface GroupPlannerScreenProps {
  onBack?: () => void;
}

export function GroupPlannerScreen({ onBack }: GroupPlannerScreenProps) {
  const [plans, setPlans] = useState<GroupPlan[]>(mockPlans);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<GroupPlan | null>(null);
  const [newPlanName, setNewPlanName] = useState('');
  const [newPlanDate, setNewPlanDate] = useState('');
  const [selectedTempleId, setSelectedTempleId] = useState('');
  const [invitePhone, setInvitePhone] = useState('');

  const getTemple = (templeId: string) => mockTemples.find(t => t.id === templeId);

  const getStatusColor = (status: GroupPlan['status']) => {
    switch (status) {
      case 'planning': return 'bg-amber-100 text-amber-700';
      case 'confirmed': return 'bg-green-100 text-green-700';
      case 'completed': return 'bg-secondary text-muted-foreground';
    }
  };

  const getMemberStatusIcon = (status: GroupMember['status']) => {
    switch (status) {
      case 'confirmed': return <Check className="w-4 h-4 text-green-600" />;
      case 'pending': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'declined': return <X className="w-4 h-4 text-red-500" />;
    }
  };

  const handleCreatePlan = () => {
    if (!newPlanName.trim() || !selectedTempleId || !newPlanDate) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const newPlan: GroupPlan = {
      id: `gp${Date.now()}`,
      name: newPlanName,
      templeId: selectedTempleId,
      date: newPlanDate,
      members: [
        { id: 'm-self', name: 'Ramesh Kumar', phone: '+91 98765 43210', status: 'confirmed', paid: false },
      ],
      totalAmount: 0,
      createdBy: 'Ramesh Kumar',
      status: 'planning',
    };

    setPlans([newPlan, ...plans]);
    setNewPlanName('');
    setNewPlanDate('');
    setSelectedTempleId('');
    setShowCreateModal(false);
    setSelectedPlan(newPlan);
    
    toast({
      title: "Plan Created!",
      description: "Now invite your family and friends to join.",
    });
  };

  const handleInviteMember = () => {
    if (!invitePhone.trim() || !selectedPlan) {
      toast({
        title: "Enter Phone Number",
        description: "Please enter a valid phone number",
        variant: "destructive",
      });
      return;
    }

    const newMember: GroupMember = {
      id: `m${Date.now()}`,
      name: `Invited (${invitePhone})`,
      phone: invitePhone,
      status: 'pending',
      paid: false,
    };

    const updatedPlan = {
      ...selectedPlan,
      members: [...selectedPlan.members, newMember],
    };

    setPlans(plans.map(p => p.id === selectedPlan.id ? updatedPlan : p));
    setSelectedPlan(updatedPlan);
    setInvitePhone('');

    toast({
      title: "Invite Sent!",
      description: `Invitation sent to ${invitePhone}`,
    });
  };

  const handleShareItinerary = () => {
    if (!selectedPlan) return;
    const temple = getTemple(selectedPlan.templeId);
    const text = `Join our pilgrimage to ${temple?.name}!\n\nDate: ${new Date(selectedPlan.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}\n\nJoin here: https://templeseva.app/group/${selectedPlan.id}`;
    
    if (navigator.share) {
      navigator.share({
        title: selectedPlan.name,
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text);
      toast({
        title: "Link Copied!",
        description: "Itinerary link copied to clipboard",
      });
    }
  };

  const handleConfirmTrip = () => {
    if (!selectedPlan) return;
    
    const updatedPlan = { ...selectedPlan, status: 'confirmed' as const };
    setPlans(plans.map(p => p.id === selectedPlan.id ? updatedPlan : p));
    setSelectedPlan(updatedPlan);
    
    toast({
      title: "Trip Confirmed!",
      description: "All members have been notified.",
    });
  };

  if (selectedPlan) {
    const temple = getTemple(selectedPlan.templeId);
    const confirmedCount = selectedPlan.members.filter(m => m.status === 'confirmed').length;
    const paidCount = selectedPlan.members.filter(m => m.paid).length;

    return (
      <div className="min-h-screen bg-background pb-24">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 safe-area-top">
          <div className="flex items-center gap-3">
            <button onClick={() => setSelectedPlan(null)} className="p-2 -ml-2">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="font-serif text-lg font-semibold text-foreground flex-1">{selectedPlan.name}</h1>
            <Button variant="ghost" size="icon" onClick={handleShareItinerary}>
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Trip Details Card */}
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center">
                <Building2 className="w-7 h-7 text-accent" />
              </div>
              <div className="flex-1">
                <h2 className="font-serif font-semibold text-foreground">{temple?.name}</h2>
                <p className="text-sm text-muted-foreground">{temple?.city}, {temple?.state}</p>
                {selectedPlan.sevaName && (
                  <span className="inline-block mt-1 px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full">
                    {selectedPlan.sevaName}
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-4 pt-3 border-t border-border">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{new Date(selectedPlan.date).toLocaleDateString('en-IN', { 
                  weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <IndianRupee className="w-4 h-4" />
                <span>₹{selectedPlan.totalAmount} total</span>
              </div>
            </div>
          </div>

          {/* Status Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-card rounded-xl border border-border p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{selectedPlan.members.length}</p>
              <p className="text-xs text-muted-foreground">Invited</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-3 text-center">
              <p className="text-2xl font-bold text-green-600">{confirmedCount}</p>
              <p className="text-xs text-muted-foreground">Confirmed</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-3 text-center">
              <p className="text-2xl font-bold text-accent">{paidCount}</p>
              <p className="text-xs text-muted-foreground">Paid</p>
            </div>
          </div>

          {/* Members List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif font-semibold text-foreground">Group Members</h3>
              <Button variant="gold" size="sm" onClick={() => document.getElementById('invite-input')?.focus()}>
                <UserPlus className="w-4 h-4 mr-1" /> Invite
              </Button>
            </div>

            <div className="space-y-2">
              {selectedPlan.members.map(member => (
                <div
                  key={member.id}
                  className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border"
                >
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">{member.name}</p>
                      {getMemberStatusIcon(member.status)}
                    </div>
                    <p className="text-xs text-muted-foreground">{member.phone}</p>
                  </div>
                  <div className="text-right">
                    {member.paid ? (
                      <span className="inline-flex items-center px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs">
                        Paid
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs">
                        Pending
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Invite via Phone */}
          <div className="bg-card rounded-xl border border-border p-4">
            <h3 className="font-medium text-foreground mb-3">Invite by Phone</h3>
            <div className="flex gap-2">
              <Input
                id="invite-input"
                placeholder="+91 98765 43210"
                value={invitePhone}
                onChange={(e) => setInvitePhone(e.target.value)}
                className="flex-1"
              />
              <Button variant="gold" onClick={handleInviteMember}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Invite via WhatsApp or SMS
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={handleShareItinerary}>
              <Share2 className="w-4 h-4 mr-2" /> Share Itinerary
            </Button>
            <Button 
              variant="gold" 
              className="flex-1"
              onClick={handleConfirmTrip}
              disabled={selectedPlan.status === 'confirmed'}
            >
              {selectedPlan.status === 'confirmed' ? 'Confirmed' : 'Confirm Trip'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 safe-area-top">
        <div className="flex items-center justify-between">
          {onBack && (
            <button onClick={onBack} className="p-2 -ml-2">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
          )}
          <h1 className="font-serif text-xl font-semibold text-foreground flex-1 text-center">Group Visits</h1>
          <Button variant="gold" size="sm" onClick={() => setShowCreateModal(true)}>
            <Plus className="w-4 h-4 mr-1" /> Create
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="p-4">
        <div className="flex gap-3 mb-6">
          <div className="flex-1 bg-card rounded-xl border border-border p-3 text-center">
            <Users className="w-5 h-5 mx-auto mb-1 text-accent" />
            <p className="text-lg font-bold text-foreground">{plans.length}</p>
            <p className="text-xs text-muted-foreground">Active Plans</p>
          </div>
          <div className="flex-1 bg-card rounded-xl border border-border p-3 text-center">
            <Calendar className="w-5 h-5 mx-auto mb-1 text-accent" />
            <p className="text-lg font-bold text-foreground">
              {plans.filter(p => p.status === 'confirmed').length}
            </p>
            <p className="text-xs text-muted-foreground">Confirmed</p>
          </div>
          <div className="flex-1 bg-card rounded-xl border border-border p-3 text-center">
            <MapPin className="w-5 h-5 mx-auto mb-1 text-accent" />
            <p className="text-lg font-bold text-foreground">
              {plans.filter(p => p.status === 'completed').length}
            </p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
        </div>

        {/* Plans List */}
        <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Your Group Plans</h2>
        <div className="space-y-3">
          {plans.map((plan, index) => {
            const temple = getTemple(plan.templeId);
            const confirmedCount = plan.members.filter(m => m.status === 'confirmed').length;

            return (
              <motion.button
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedPlan(plan)}
                className="w-full bg-card rounded-xl border border-border p-4 text-left hover:shadow-card transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{plan.name}</h3>
                      <span className={cn("px-2 py-0.5 rounded-full text-xs", getStatusColor(plan.status))}>
                        {plan.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{temple?.name}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(plan.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {confirmedCount}/{plan.members.length} confirmed
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {plans.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <Users className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">No Group Plans Yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create a group pilgrimage and invite family & friends
            </p>
            <Button variant="gold" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4 mr-1" /> Create First Plan
            </Button>
          </div>
        )}
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-end"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-card rounded-t-2xl p-6 safe-area-bottom"
            >
              <div className="w-12 h-1 bg-border rounded-full mx-auto mb-6" />
              <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Create Group Plan</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="plan-name">Plan Name</Label>
                  <Input
                    id="plan-name"
                    placeholder="e.g., Family Tirupati Visit"
                    value={newPlanName}
                    onChange={(e) => setNewPlanName(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="temple-select">Select Temple</Label>
                  <Select value={selectedTempleId} onValueChange={setSelectedTempleId}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Choose a temple" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockTemples.map(temple => (
                        <SelectItem key={temple.id} value={temple.id}>
                          {temple.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="plan-date">Visit Date</Label>
                  <Input
                    id="plan-date"
                    type="date"
                    value={newPlanDate}
                    onChange={(e) => setNewPlanDate(e.target.value)}
                    className="mt-1"
                  />
                </div>
                
                <Button variant="gold" className="w-full" onClick={handleCreatePlan}>
                  Create Plan
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
