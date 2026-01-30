import { useState, useEffect } from 'react';
import { X, ChevronDown, User, Users, Heart, Baby, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { FamilyMember } from '@/types/temple';
import { gotraOptions, rashiOptions, nakshatraOptions } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface AddFamilyMemberSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (member: Omit<FamilyMember, 'id'>) => void;
  editingMember?: FamilyMember | null;
}

type RelationshipType = FamilyMember['relationship'];

const relationships: { id: RelationshipType; label: string; icon: typeof User }[] = [
  { id: 'self', label: 'Self', icon: User },
  { id: 'spouse', label: 'Spouse', icon: Heart },
  { id: 'parent', label: 'Parent', icon: Users },
  { id: 'child', label: 'Child', icon: Baby },
  { id: 'sibling', label: 'Sibling', icon: Users },
  { id: 'grandparent', label: 'Grandparent', icon: Users },
  { id: 'other', label: 'Other', icon: UserPlus },
];

export function AddFamilyMemberSheet({ isOpen, onClose, onSave, editingMember }: AddFamilyMemberSheetProps) {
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

  useEffect(() => {
    if (editingMember) {
      setFormData({
        name: editingMember.name,
        relationship: editingMember.relationship,
        gotra: editingMember.gotra || '',
        rashi: editingMember.rashi || '',
        nakshatra: editingMember.nakshatra || '',
        dateOfBirth: editingMember.dateOfBirth || '',
      });
    } else {
      setFormData({
        name: '',
        relationship: 'other',
        gotra: '',
        rashi: '',
        nakshatra: '',
        dateOfBirth: '',
      });
    }
  }, [editingMember, isOpen]);

  const handleSave = () => {
    if (!formData.name.trim()) return;
    onSave(formData);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="font-serif">
            {editingMember ? 'Edit Family Member' : 'Add Family Member'}
          </SheetTitle>
        </SheetHeader>

        <div className="py-6 space-y-5">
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
              {relationships.map(rel => (
                <button
                  key={rel.id}
                  onClick={() => setFormData({ ...formData, relationship: rel.id })}
                  className={cn(
                    "p-2 rounded-lg border text-center transition-all flex flex-col items-center gap-1",
                    formData.relationship === rel.id
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border bg-card text-muted-foreground hover:border-accent/50"
                  )}
                >
                  <rel.icon className="w-5 h-5" />
                  <span className="text-xs">{rel.label}</span>
                </button>
              ))}
            </div>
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

          {/* Gotra */}
          <div className="relative">
            <label className="text-sm font-medium text-foreground block mb-2">Gotra</label>
            <button
              onClick={() => {
                setShowGotraDropdown(!showGotraDropdown);
                setShowRashiDropdown(false);
                setShowNakshatraDropdown(false);
              }}
              className="w-full p-3 bg-background border border-input rounded-lg text-left flex items-center justify-between"
            >
              <span className={formData.gotra ? 'text-foreground' : 'text-muted-foreground'}>
                {formData.gotra || 'Select Gotra'}
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
            {showGotraDropdown && (
              <div className="absolute z-20 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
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
              onClick={() => {
                setShowRashiDropdown(!showRashiDropdown);
                setShowGotraDropdown(false);
                setShowNakshatraDropdown(false);
              }}
              className="w-full p-3 bg-background border border-input rounded-lg text-left flex items-center justify-between"
            >
              <span className={formData.rashi ? 'text-foreground' : 'text-muted-foreground'}>
                {formData.rashi || 'Select Rashi'}
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
            {showRashiDropdown && (
              <div className="absolute z-20 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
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
              onClick={() => {
                setShowNakshatraDropdown(!showNakshatraDropdown);
                setShowGotraDropdown(false);
                setShowRashiDropdown(false);
              }}
              className="w-full p-3 bg-background border border-input rounded-lg text-left flex items-center justify-between"
            >
              <span className={formData.nakshatra ? 'text-foreground' : 'text-muted-foreground'}>
                {formData.nakshatra || 'Select Nakshatra'}
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
            {showNakshatraDropdown && (
              <div className="absolute z-20 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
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

          {/* Save Button */}
          <Button
            variant="gold"
            className="w-full"
            onClick={handleSave}
            disabled={!formData.name.trim()}
          >
            {editingMember ? 'Save Changes' : 'Add Member'}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
