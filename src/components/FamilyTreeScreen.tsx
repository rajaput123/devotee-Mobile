import { useState } from 'react';
import { ArrowLeft, Plus, Edit2, Trash2, User, Users, ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FamilyMember } from '@/types/temple';
import { mockFamilyMembers, gotraOptions, rashiOptions, nakshatraOptions } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface FamilyTreeScreenProps {
  onBack?: () => void;
}

type RelationshipType = FamilyMember['relationship'];

const relationshipLabels: Record<RelationshipType, string> = {
  self: 'Self',
  spouse: 'Spouse',
  parent: 'Parent',
  child: 'Child',
  sibling: 'Sibling',
  grandparent: 'Grandparent',
  other: 'Other',
};

const relationshipIcons: Record<RelationshipType, string> = {
  self: '👤',
  spouse: '💑',
  parent: '👨‍👩‍👦',
  child: '👶',
  sibling: '👫',
  grandparent: '👴',
  other: '👥',
};

export function FamilyTreeScreen({ onBack }: FamilyTreeScreenProps) {
  const [members, setMembers] = useState<FamilyMember[]>(mockFamilyMembers);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [expandedMember, setExpandedMember] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    relationship: 'other' as RelationshipType,
    gotra: '',
    rashi: '',
    nakshatra: '',
    dateOfBirth: '',
  });

  const [showGotraDropdown, setShowGotraDropdown] = useState(false);
  const [showRashiDropdown, setShowRashiDropdown] = useState(false);
  const [showNakshatraDropdown, setShowNakshatraDropdown] = useState(false);

  const resetForm = () => {
    setFormData({
      name: '',
      relationship: 'other',
      gotra: '',
      rashi: '',
      nakshatra: '',
      dateOfBirth: '',
    });
  };

  const handleOpenAdd = () => {
    resetForm();
    setEditingMember(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (member: FamilyMember) => {
    setFormData({
      name: member.name,
      relationship: member.relationship,
      gotra: member.gotra || '',
      rashi: member.rashi || '',
      nakshatra: member.nakshatra || '',
      dateOfBirth: member.dateOfBirth || '',
    });
    setEditingMember(member);
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (!formData.name.trim()) return;

    if (editingMember) {
      setMembers(members.map(m => 
        m.id === editingMember.id 
          ? { ...m, ...formData }
          : m
      ));
    } else {
      const newMember: FamilyMember = {
        id: `f${Date.now()}`,
        ...formData,
      };
      setMembers([...members, newMember]);
    }

    setShowAddModal(false);
    resetForm();
    setEditingMember(null);
  };

  const handleDelete = (memberId: string) => {
    setMembers(members.filter(m => m.id !== memberId));
    setExpandedMember(null);
  };

  const groupedMembers = members.reduce((acc, member) => {
    const rel = member.relationship;
    if (!acc[rel]) acc[rel] = [];
    acc[rel].push(member);
    return acc;
  }, {} as Record<RelationshipType, FamilyMember[]>);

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
          <h1 className="font-serif text-xl font-semibold text-foreground flex-1 text-center">Family Tree</h1>
          <Button variant="gold" size="sm" onClick={handleOpenAdd}>
            <Plus className="w-4 h-4 mr-1" /> Add
          </Button>
        </div>
      </div>

      <div className="p-4">
        {/* Family Stats */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 bg-card rounded-xl border border-border p-4 text-center">
            <Users className="w-6 h-6 mx-auto mb-2 text-accent" />
            <p className="text-2xl font-bold text-foreground">{members.length}</p>
            <p className="text-xs text-muted-foreground">Family Members</p>
          </div>
          <div className="flex-1 bg-card rounded-xl border border-border p-4 text-center">
            <span className="text-2xl block mb-1">🛕</span>
            <p className="text-2xl font-bold text-foreground">12</p>
            <p className="text-xs text-muted-foreground">Joint Sevas</p>
          </div>
        </div>

        {/* Family Tree Visualization */}
        <div className="mb-6">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Your Family</h2>
          
          {Object.entries(groupedMembers).map(([relationship, relationMembers]) => (
            <div key={relationship} className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{relationshipIcons[relationship as RelationshipType]}</span>
                <h3 className="text-sm font-medium text-muted-foreground capitalize">
                  {relationshipLabels[relationship as RelationshipType]}
                  {relationMembers.length > 1 && 's'}
                </h3>
              </div>

              <div className="space-y-2">
                {relationMembers.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-card rounded-xl border border-border overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedMember(expandedMember === member.id ? null : member.id)}
                      className="w-full flex items-center gap-3 p-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                        <User className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-medium text-foreground">{member.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{member.relationship}</p>
                      </div>
                      <ChevronDown className={cn(
                        "w-5 h-5 text-muted-foreground transition-transform",
                        expandedMember === member.id && "rotate-180"
                      )} />
                    </button>

                    <AnimatePresence>
                      {expandedMember === member.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="border-t border-border overflow-hidden"
                        >
                          <div className="p-4 bg-secondary/30">
                            <div className="grid grid-cols-2 gap-3 mb-4">
                              {member.gotra && (
                                <div>
                                  <p className="text-xs text-muted-foreground">Gotra</p>
                                  <p className="text-sm font-medium text-foreground">{member.gotra}</p>
                                </div>
                              )}
                              {member.rashi && (
                                <div>
                                  <p className="text-xs text-muted-foreground">Rashi</p>
                                  <p className="text-sm font-medium text-foreground">{member.rashi}</p>
                                </div>
                              )}
                              {member.nakshatra && (
                                <div>
                                  <p className="text-xs text-muted-foreground">Nakshatra</p>
                                  <p className="text-sm font-medium text-foreground">{member.nakshatra}</p>
                                </div>
                              )}
                              {member.dateOfBirth && (
                                <div>
                                  <p className="text-xs text-muted-foreground">Date of Birth</p>
                                  <p className="text-sm font-medium text-foreground">{member.dateOfBirth}</p>
                                </div>
                              )}
                            </div>

                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenEdit(member);
                                }}
                              >
                                <Edit2 className="w-4 h-4 mr-1" /> Edit
                              </Button>
                              {member.relationship !== 'self' && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-destructive hover:bg-destructive/10"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDelete(member.id);
                                  }}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {members.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <Users className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">No Family Members</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Add family members to book sevas together
            </p>
            <Button variant="gold" onClick={handleOpenAdd}>
              <Plus className="w-4 h-4 mr-1" /> Add First Member
            </Button>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-end"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-card rounded-t-2xl p-6 safe-area-bottom max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-xl font-semibold text-foreground">
                  {editingMember ? 'Edit Member' : 'Add Family Member'}
                </h2>
                <button onClick={() => setShowAddModal(false)} className="p-2">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Full Name *</label>
                  <Input
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                {/* Relationship */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Relationship *</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(Object.keys(relationshipLabels) as RelationshipType[]).map(rel => (
                      <button
                        key={rel}
                        onClick={() => setFormData({ ...formData, relationship: rel })}
                        className={cn(
                          "p-2 rounded-lg border text-center transition-all",
                          formData.relationship === rel
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-border bg-card text-muted-foreground hover:border-accent/50"
                        )}
                      >
                        <span className="text-lg block mb-1">{relationshipIcons[rel]}</span>
                        <span className="text-xs">{relationshipLabels[rel]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gotra */}
                <div className="relative">
                  <label className="text-sm font-medium text-foreground block mb-2">Gotra</label>
                  <button
                    onClick={() => setShowGotraDropdown(!showGotraDropdown)}
                    className="w-full p-3 bg-background border border-input rounded-md text-left flex items-center justify-between"
                  >
                    <span className={formData.gotra ? 'text-foreground' : 'text-muted-foreground'}>
                      {formData.gotra || 'Select Gotra'}
                    </span>
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </button>
                  {showGotraDropdown && (
                    <div className="absolute z-10 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                      {gotraOptions.map(option => (
                        <button
                          key={option}
                          onClick={() => {
                            setFormData({ ...formData, gotra: option });
                            setShowGotraDropdown(false);
                          }}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-secondary transition-colors"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Rashi */}
                <div className="relative">
                  <label className="text-sm font-medium text-foreground block mb-2">Rashi</label>
                  <button
                    onClick={() => setShowRashiDropdown(!showRashiDropdown)}
                    className="w-full p-3 bg-background border border-input rounded-md text-left flex items-center justify-between"
                  >
                    <span className={formData.rashi ? 'text-foreground' : 'text-muted-foreground'}>
                      {formData.rashi || 'Select Rashi'}
                    </span>
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </button>
                  {showRashiDropdown && (
                    <div className="absolute z-10 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                      {rashiOptions.map(option => (
                        <button
                          key={option}
                          onClick={() => {
                            setFormData({ ...formData, rashi: option });
                            setShowRashiDropdown(false);
                          }}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-secondary transition-colors"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Nakshatra */}
                <div className="relative">
                  <label className="text-sm font-medium text-foreground block mb-2">Nakshatra</label>
                  <button
                    onClick={() => setShowNakshatraDropdown(!showNakshatraDropdown)}
                    className="w-full p-3 bg-background border border-input rounded-md text-left flex items-center justify-between"
                  >
                    <span className={formData.nakshatra ? 'text-foreground' : 'text-muted-foreground'}>
                      {formData.nakshatra || 'Select Nakshatra'}
                    </span>
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </button>
                  {showNakshatraDropdown && (
                    <div className="absolute z-10 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                      {nakshatraOptions.map(option => (
                        <button
                          key={option}
                          onClick={() => {
                            setFormData({ ...formData, nakshatra: option });
                            setShowNakshatraDropdown(false);
                          }}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-secondary transition-colors"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Date of Birth</label>
                  <Input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  />
                </div>
                
                <Button 
                  variant="gold" 
                  className="w-full" 
                  onClick={handleSave}
                  disabled={!formData.name.trim()}
                >
                  {editingMember ? 'Save Changes' : 'Add Member'}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
