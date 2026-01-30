import { useState, useRef } from 'react';
import { ArrowLeft, Plus, Edit2, Trash2, User, ZoomIn, ZoomOut, Move } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FamilyMember } from '@/types/temple';
import { mockFamilyMembers, gotraOptions, rashiOptions, nakshatraOptions } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { AddFamilyMemberSheet } from './AddFamilyMemberSheet';

interface FamilyTreeVisualProps {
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

export function FamilyTreeVisual({ onBack }: FamilyTreeVisualProps) {
  const [members, setMembers] = useState<FamilyMember[]>(mockFamilyMembers);
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [zoom, setZoom] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 2));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));

  const handleAddMember = (member: Omit<FamilyMember, 'id'>) => {
    const newMember: FamilyMember = {
      id: `f${Date.now()}`,
      ...member,
    };
    setMembers([...members, newMember]);
    setShowAddSheet(false);
  };

  const handleEditMember = (member: Omit<FamilyMember, 'id'>) => {
    if (editingMember) {
      setMembers(members.map(m => 
        m.id === editingMember.id ? { ...m, ...member } : m
      ));
      setEditingMember(null);
      setShowAddSheet(false);
    }
  };

  const handleDeleteMember = (memberId: string) => {
    setMembers(members.filter(m => m.id !== memberId));
    setSelectedMember(null);
  };

  // Group members by relationship
  const selfMember = members.find(m => m.relationship === 'self');
  const spouseMember = members.find(m => m.relationship === 'spouse');
  const parents = members.filter(m => m.relationship === 'parent');
  const grandparents = members.filter(m => m.relationship === 'grandparent');
  const children = members.filter(m => m.relationship === 'child');
  const siblings = members.filter(m => m.relationship === 'sibling');

  const MemberNode = ({ member, size = 'normal' }: { member: FamilyMember; size?: 'small' | 'normal' | 'large' }) => {
    const sizeClasses = {
      small: 'w-14 h-14',
      normal: 'w-20 h-20',
      large: 'w-24 h-24',
    };
    const iconSize = {
      small: 'w-6 h-6',
      normal: 'w-8 h-8',
      large: 'w-10 h-10',
    };

    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setSelectedMember(selectedMember?.id === member.id ? null : member)}
        className={cn(
          "flex flex-col items-center",
          selectedMember?.id === member.id && "ring-2 ring-accent ring-offset-2 rounded-full"
        )}
      >
        <div className={cn(
          sizeClasses[size],
          "rounded-full flex items-center justify-center",
          member.relationship === 'self' ? "bg-accent text-accent-foreground" : "bg-secondary"
        )}>
          <User className={iconSize[size]} />
        </div>
        <p className="text-xs font-medium text-foreground mt-2 text-center max-w-[80px] truncate">
          {member.name.split(' ')[0]}
        </p>
        <p className="text-xs text-muted-foreground capitalize">
          {relationshipLabels[member.relationship]}
        </p>
      </motion.button>
    );
  };

  const Connector = ({ direction, length = 40 }: { direction: 'up' | 'down' | 'left' | 'right'; length?: number }) => {
    const styles = {
      up: { width: 2, height: length, marginBottom: -2 },
      down: { width: 2, height: length, marginTop: -2 },
      left: { width: length, height: 2, marginRight: -2 },
      right: { width: length, height: 2, marginLeft: -2 },
    };
    return <div className="bg-border" style={styles[direction]} />;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 safe-area-top">
        <div className="flex items-center justify-between">
          {onBack && (
            <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
          )}
          <h1 className="font-serif text-xl font-semibold text-foreground flex-1 text-center">Family Tree</h1>
          <Button variant="gold" size="sm" onClick={() => setShowAddSheet(true)}>
            <Plus className="w-4 h-4 mr-1" /> Add
          </Button>
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="fixed bottom-24 right-4 z-30 flex flex-col gap-2">
        <Button variant="outline" size="icon" onClick={handleZoomIn} className="bg-card shadow-lg">
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={handleZoomOut} className="bg-card shadow-lg">
          <ZoomOut className="w-4 h-4" />
        </Button>
      </div>

      {/* Tree Container */}
      <div 
        ref={containerRef}
        className="overflow-auto h-[calc(100vh-120px)] p-4"
      >
        <div 
          className="min-w-[600px] min-h-[600px] flex flex-col items-center justify-center gap-4 transition-transform"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center top' }}
        >
          {/* Grandparents Row */}
          {grandparents.length > 0 && (
            <>
              <div className="flex gap-8 items-end">
                {grandparents.map((member) => (
                  <MemberNode key={member.id} member={member} size="small" />
                ))}
              </div>
              <Connector direction="down" length={30} />
            </>
          )}

          {/* Parents Row */}
          {parents.length > 0 && (
            <>
              <div className="flex gap-8 items-end">
                {parents.map((member) => (
                  <MemberNode key={member.id} member={member} size="normal" />
                ))}
              </div>
              <Connector direction="down" length={30} />
            </>
          )}

          {/* Self & Spouse Row */}
          <div className="flex items-center gap-4">
            {/* Siblings on left */}
            {siblings.length > 0 && (
              <div className="flex gap-4 items-center">
                {siblings.map((member) => (
                  <MemberNode key={member.id} member={member} size="small" />
                ))}
                <div className="w-8 h-0.5 bg-border" />
              </div>
            )}

            {/* Self */}
            {selfMember && (
              <MemberNode member={selfMember} size="large" />
            )}

            {/* Spouse connection */}
            {spouseMember && (
              <>
                <div className="flex items-center">
                  <div className="w-8 h-0.5 bg-accent" />
                  <div className="w-3 h-3 rounded-full bg-accent flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-foreground" />
                  </div>
                  <div className="w-8 h-0.5 bg-accent" />
                </div>
                <MemberNode member={spouseMember} size="large" />
              </>
            )}
          </div>

          {/* Children Row */}
          {children.length > 0 && (
            <>
              <Connector direction="down" length={30} />
              <div className="flex gap-8 items-start">
                {children.map((member) => (
                  <MemberNode key={member.id} member={member} size="normal" />
                ))}
              </div>
            </>
          )}

          {/* Empty State */}
          {members.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                <User className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">No Family Members</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add family members to build your tree
              </p>
              <Button variant="gold" onClick={() => setShowAddSheet(true)}>
                <Plus className="w-4 h-4 mr-1" /> Add First Member
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Selected Member Actions */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-20 left-4 right-4 z-30"
          >
            <div className="bg-card rounded-xl border border-border shadow-elevated p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{selectedMember.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {relationshipLabels[selectedMember.relationship]}
                  </p>
                </div>
              </div>

              {/* Details */}
              {(selectedMember.gotra || selectedMember.rashi || selectedMember.nakshatra) && (
                <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-secondary/50 rounded-lg">
                  {selectedMember.gotra && (
                    <div>
                      <p className="text-xs text-muted-foreground">Gotra</p>
                      <p className="text-sm font-medium text-foreground">{selectedMember.gotra}</p>
                    </div>
                  )}
                  {selectedMember.rashi && (
                    <div>
                      <p className="text-xs text-muted-foreground">Rashi</p>
                      <p className="text-sm font-medium text-foreground">{selectedMember.rashi}</p>
                    </div>
                  )}
                  {selectedMember.nakshatra && (
                    <div>
                      <p className="text-xs text-muted-foreground">Nakshatra</p>
                      <p className="text-sm font-medium text-foreground">{selectedMember.nakshatra}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => {
                    setEditingMember(selectedMember);
                    setShowAddSheet(true);
                  }}
                >
                  <Edit2 className="w-4 h-4 mr-1" /> Edit
                </Button>
                {selectedMember.relationship !== 'self' && (
                  <Button 
                    variant="outline" 
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => handleDeleteMember(selectedMember.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add/Edit Member Sheet */}
      <AddFamilyMemberSheet
        isOpen={showAddSheet}
        onClose={() => {
          setShowAddSheet(false);
          setEditingMember(null);
        }}
        onSave={editingMember ? handleEditMember : handleAddMember}
        editingMember={editingMember}
      />
    </div>
  );
}
