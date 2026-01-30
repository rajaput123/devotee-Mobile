import { useState } from 'react';
import { ArrowLeft, Plus, Users, UsersRound, Heart, User, Settings, Share2, ChevronRight, Link2, MessageCircle, LogOut, MoreVertical, UserPlus, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface GroupMember {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  role: 'admin' | 'member';
  joinedAt: string;
}

interface Group {
  id: string;
  name: string;
  type: 'family' | 'friends' | 'custom';
  icon: string;
  members: GroupMember[];
  createdAt: string;
  createdBy: string;
  sharedContent: {
    temples: number;
    posts: number;
    events: number;
  };
}

const mockGroups: Group[] = [
  {
    id: 'g1',
    name: 'Kumar Family',
    type: 'family',
    icon: '👨‍👩‍👧‍👦',
    members: [
      { id: 'm1', name: 'Ramesh Kumar', phone: '+91 98765 43210', role: 'admin', joinedAt: '2024-01-01' },
      { id: 'm2', name: 'Lakshmi Devi', phone: '+91 98765 43211', role: 'member', joinedAt: '2024-01-01' },
      { id: 'm3', name: 'Suresh Kumar', phone: '+91 98765 43212', role: 'member', joinedAt: '2024-01-02' },
      { id: 'm4', name: 'Priya Kumar', phone: '+91 98765 43213', role: 'member', joinedAt: '2024-01-03' },
    ],
    createdAt: '2024-01-01',
    createdBy: 'Ramesh Kumar',
    sharedContent: { temples: 5, posts: 12, events: 3 },
  },
  {
    id: 'g2',
    name: 'Office Friends',
    type: 'friends',
    icon: '🤝',
    members: [
      { id: 'm5', name: 'Rahul Sharma', phone: '+91 99999 11111', role: 'admin', joinedAt: '2024-02-01' },
      { id: 'm6', name: 'Amit Patel', phone: '+91 99999 22222', role: 'member', joinedAt: '2024-02-02' },
      { id: 'm7', name: 'Neha Singh', phone: '+91 99999 33333', role: 'member', joinedAt: '2024-02-03' },
    ],
    createdAt: '2024-02-01',
    createdBy: 'Rahul Sharma',
    sharedContent: { temples: 3, posts: 8, events: 1 },
  },
  {
    id: 'g3',
    name: 'Temple Yatra Club',
    type: 'custom',
    icon: '🛕',
    members: [
      { id: 'm8', name: 'Ramesh Kumar', phone: '+91 98765 43210', role: 'admin', joinedAt: '2024-03-01' },
      { id: 'm9', name: 'Vikram Singh', phone: '+91 88888 44444', role: 'member', joinedAt: '2024-03-02' },
    ],
    createdAt: '2024-03-01',
    createdBy: 'Ramesh Kumar',
    sharedContent: { temples: 8, posts: 15, events: 5 },
  },
];

const groupTypeIcons = {
  family: '👨‍👩‍👧‍👦',
  friends: '🤝',
  custom: '✨',
};

interface GroupsScreenProps {
  onBack?: () => void;
}

export function GroupsScreen({ onBack }: GroupsScreenProps) {
  const [groups, setGroups] = useState<Group[]>(mockGroups);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [showCreateSheet, setShowCreateSheet] = useState(false);
  const [showInviteSheet, setShowInviteSheet] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  
  // Create form state
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupType, setNewGroupType] = useState<'family' | 'friends' | 'custom'>('family');
  const [invitePhone, setInvitePhone] = useState('');

  const getTypeIcon = (type: Group['type']) => {
    switch (type) {
      case 'family': return <Heart className="w-4 h-4" />;
      case 'friends': return <UsersRound className="w-4 h-4" />;
      case 'custom': return <Users className="w-4 h-4" />;
    }
  };

  const handleCreateGroup = () => {
    if (!newGroupName.trim()) return;
    
    const newGroup: Group = {
      id: `g${Date.now()}`,
      name: newGroupName,
      type: newGroupType,
      icon: groupTypeIcons[newGroupType],
      members: [
        { id: 'm-self', name: 'Ramesh Kumar', phone: '+91 98765 43210', role: 'admin', joinedAt: new Date().toISOString() },
      ],
      createdAt: new Date().toISOString(),
      createdBy: 'Ramesh Kumar',
      sharedContent: { temples: 0, posts: 0, events: 0 },
    };
    
    setGroups([newGroup, ...groups]);
    setNewGroupName('');
    setNewGroupType('family');
    setShowCreateSheet(false);
  };

  const handleInviteMember = () => {
    if (!invitePhone.trim() || !selectedGroup) return;
    
    const newMember: GroupMember = {
      id: `m${Date.now()}`,
      name: `Invited (${invitePhone})`,
      phone: invitePhone,
      role: 'member',
      joinedAt: new Date().toISOString(),
    };
    
    setGroups(groups.map(g => 
      g.id === selectedGroup.id
        ? { ...g, members: [...g.members, newMember] }
        : g
    ));
    setSelectedGroup({
      ...selectedGroup,
      members: [...selectedGroup.members, newMember],
    });
    setInvitePhone('');
    setShowInviteSheet(false);
  };

  const handleShareViaWhatsApp = () => {
    if (!selectedGroup) return;
    const text = `Join my group "${selectedGroup.name}" on Temple Seva App! Click here to join: https://templeseva.app/join/${selectedGroup.id}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleCopyLink = () => {
    if (!selectedGroup) return;
    navigator.clipboard.writeText(`https://templeseva.app/join/${selectedGroup.id}`);
  };

  const handleLeaveGroup = () => {
    if (!selectedGroup) return;
    setGroups(groups.filter(g => g.id !== selectedGroup.id));
    setSelectedGroup(null);
    setShowLeaveConfirm(false);
  };

  // Group Detail View
  if (selectedGroup) {
    return (
      <div className="min-h-screen bg-background pb-24">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 safe-area-top">
          <div className="flex items-center gap-3">
            <button onClick={() => setSelectedGroup(null)} className="p-2 -ml-2">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex-1">
              <h1 className="font-serif text-lg font-semibold text-foreground">{selectedGroup.name}</h1>
              <p className="text-xs text-muted-foreground">{selectedGroup.members.length} members</p>
            </div>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Group Info Card */}
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                {selectedGroup.type === 'family' ? <Heart className="w-8 h-8 text-accent" /> :
                 selectedGroup.type === 'friends' ? <UsersRound className="w-8 h-8 text-accent" /> :
                 <Users className="w-8 h-8 text-accent" />}
              </div>
              <div className="flex-1">
                <h2 className="font-serif text-xl font-semibold text-foreground">{selectedGroup.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  {getTypeIcon(selectedGroup.type)}
                  <span className="text-sm text-muted-foreground capitalize">{selectedGroup.type} Group</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">{selectedGroup.sharedContent.temples}</p>
                <p className="text-xs text-muted-foreground">Temples</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">{selectedGroup.sharedContent.posts}</p>
                <p className="text-xs text-muted-foreground">Posts</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">{selectedGroup.sharedContent.events}</p>
                <p className="text-xs text-muted-foreground">Events</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="h-auto py-3 flex-col gap-1"
              onClick={() => setShowInviteSheet(true)}
            >
              <UserPlus className="w-5 h-5" />
              <span className="text-xs">Invite Members</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex-col gap-1"
              onClick={handleShareViaWhatsApp}
            >
              <Share2 className="w-5 h-5" />
              <span className="text-xs">Share Group</span>
            </Button>
          </div>

          {/* Members List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif font-semibold text-foreground">Members</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowInviteSheet(true)}>
                <Plus className="w-4 h-4 mr-1" /> Add
              </Button>
            </div>

            <div className="space-y-2">
              {selectedGroup.members.map((member) => (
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
                      {member.role === 'admin' && (
                        <span className="px-1.5 py-0.5 bg-accent/10 text-accent text-xs rounded">Admin</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{member.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Share Options */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-medium text-foreground">Share Content</h3>
              <p className="text-xs text-muted-foreground mt-1">Share temples, posts, and events with this group</p>
            </div>
            <button className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-foreground">Share via WhatsApp</p>
                <p className="text-xs text-muted-foreground">Invite members instantly</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <button 
              onClick={handleCopyLink}
              className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors border-t border-border"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Link2 className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-foreground">Copy Invite Link</p>
                <p className="text-xs text-muted-foreground">Share link anywhere</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Leave Group */}
          <Button 
            variant="ghost" 
            className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => setShowLeaveConfirm(true)}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Leave Group
          </Button>
        </div>

        {/* Invite Sheet */}
        <Sheet open={showInviteSheet} onOpenChange={setShowInviteSheet}>
          <SheetContent side="bottom" className="rounded-t-3xl">
            <SheetHeader>
              <SheetTitle className="font-serif">Invite Members</SheetTitle>
            </SheetHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label>Phone Number</Label>
                <Input
                  placeholder="+91 98765 43210"
                  value={invitePhone}
                  onChange={(e) => setInvitePhone(e.target.value)}
                  className="mt-2"
                />
              </div>
              <Button variant="gold" className="w-full" onClick={handleInviteMember}>
                Send Invite
              </Button>
              <Button variant="outline" className="w-full" onClick={handleShareViaWhatsApp}>
                <MessageCircle className="w-4 h-4 mr-2" />
                Invite via WhatsApp
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        {/* Leave Confirmation */}
        <AnimatePresence>
          {showLeaveConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
              onClick={() => setShowLeaveConfirm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card rounded-xl p-6 w-full max-w-sm"
              >
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Leave Group?</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Are you sure you want to leave "{selectedGroup.name}"? You will need to be invited again to rejoin.
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={() => setShowLeaveConfirm(false)}>
                    Cancel
                  </Button>
                  <Button variant="destructive" className="flex-1" onClick={handleLeaveGroup}>
                    Leave
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Groups List View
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
          <h1 className="font-serif text-xl font-semibold text-foreground flex-1 text-center">My Groups</h1>
          <Button variant="gold" size="sm" onClick={() => setShowCreateSheet(true)}>
            <Plus className="w-4 h-4 mr-1" /> Create
          </Button>
        </div>
      </div>

      <div className="p-4">
        {/* Groups List */}
        <div className="space-y-3">
          {groups.map((group, index) => (
            <motion.button
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedGroup(group)}
              className="w-full bg-card rounded-xl border border-border p-4 text-left hover:shadow-card transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                  {group.type === 'family' ? <Heart className="w-7 h-7 text-accent" /> :
                   group.type === 'friends' ? <UsersRound className="w-7 h-7 text-accent" /> :
                   <Users className="w-7 h-7 text-accent" />}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{group.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {getTypeIcon(group.type)}
                    <span className="text-sm text-muted-foreground">
                      {group.members.length} members
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </motion.button>
          ))}
        </div>

        {groups.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <Users className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">No Groups Yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create a group to share temples and experiences
            </p>
            <Button variant="gold" onClick={() => setShowCreateSheet(true)}>
              <Plus className="w-4 h-4 mr-1" /> Create First Group
            </Button>
          </div>
        )}
      </div>

      {/* Create Group Sheet */}
      <Sheet open={showCreateSheet} onOpenChange={setShowCreateSheet}>
        <SheetContent side="bottom" className="rounded-t-3xl">
          <SheetHeader>
            <SheetTitle className="font-serif">Create New Group</SheetTitle>
          </SheetHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Group Name</Label>
              <Input
                placeholder="e.g., Kumar Family"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                className="mt-2"
              />
            </div>

            <div>
              <Label>Group Type</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {(['family', 'friends', 'custom'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setNewGroupType(type)}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 rounded-xl border transition-colors",
                      newGroupType === type
                        ? "border-accent bg-accent/10"
                        : "border-border"
                    )}
                  >
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      {type === 'family' ? <Heart className="w-5 h-5 text-accent" /> :
                       type === 'friends' ? <UsersRound className="w-5 h-5 text-accent" /> :
                       <Users className="w-5 h-5 text-accent" />}
                    </div>
                    <span className="text-sm font-medium capitalize">{type}</span>
                  </button>
                ))}
              </div>
            </div>

            <Button variant="gold" className="w-full" onClick={handleCreateGroup}>
              Create Group
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
