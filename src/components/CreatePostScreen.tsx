import { useState } from 'react';
import { ArrowLeft, Camera, Image, MapPin, Users, Hash, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { mockTemples, mockFamilyMembers } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface CreatePostScreenProps {
  onBack: () => void;
  onPost: () => void;
}

export function CreatePostScreen({ onBack, onPost }: CreatePostScreenProps) {
  const [caption, setCaption] = useState('');
  const [selectedTemple, setSelectedTemple] = useState<string | null>(null);
  const [selectedSeva, setSelectedSeva] = useState<string | null>(null);
  const [taggedMembers, setTaggedMembers] = useState<string[]>([]);
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [showTemplePicker, setShowTemplePicker] = useState(false);
  const [showMemberPicker, setShowMemberPicker] = useState(false);

  const handleAddTag = () => {
    if (newTag.trim() && !hashtags.includes(`#${newTag.trim()}`)) {
      setHashtags([...hashtags, `#${newTag.trim()}`]);
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setHashtags(hashtags.filter(t => t !== tag));
  };

  const toggleMember = (memberId: string) => {
    if (taggedMembers.includes(memberId)) {
      setTaggedMembers(taggedMembers.filter(id => id !== memberId));
    } else {
      setTaggedMembers([...taggedMembers, memberId]);
    }
  };

  const selectedTempleData = mockTemples.find(t => t.id === selectedTemple);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 safe-area-top">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-serif text-lg font-semibold text-foreground">Share Experience</h1>
          <Button 
            variant="gold" 
            size="sm" 
            onClick={onPost}
            disabled={!caption.trim() || !selectedTemple}
          >
            Post
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Image Upload Area */}
        <div className="aspect-video bg-secondary rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
            <Camera className="w-8 h-8 text-accent" />
          </div>
          <div className="text-center">
            <p className="font-medium text-foreground">Add Photos</p>
            <p className="text-sm text-muted-foreground">Share your temple experience</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Camera className="w-4 h-4 mr-1" /> Camera
            </Button>
            <Button variant="outline" size="sm">
              <Image className="w-4 h-4 mr-1" /> Gallery
            </Button>
          </div>
        </div>

        {/* Caption */}
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">Caption</label>
          <Textarea
            placeholder="Share your divine experience..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="min-h-[100px] resize-none"
          />
        </div>

        {/* Temple Selection */}
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            <MapPin className="w-4 h-4 inline mr-1" /> Tag Temple
          </label>
          {selectedTempleData ? (
            <div className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                <span className="text-2xl">🛕</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{selectedTempleData.name}</p>
                <p className="text-xs text-muted-foreground">{selectedTempleData.city}, {selectedTempleData.state}</p>
              </div>
              <button onClick={() => setSelectedTemple(null)} className="p-1 text-muted-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowTemplePicker(!showTemplePicker)}
              className="w-full p-3 bg-card rounded-xl border border-border text-left text-muted-foreground hover:border-accent transition-colors"
            >
              Select a temple...
            </button>
          )}

          {showTemplePicker && !selectedTemple && (
            <div className="mt-2 bg-card rounded-xl border border-border max-h-48 overflow-y-auto">
              {mockTemples.map(temple => (
                <button
                  key={temple.id}
                  onClick={() => {
                    setSelectedTemple(temple.id);
                    setShowTemplePicker(false);
                  }}
                  className="w-full flex items-center gap-3 p-3 hover:bg-secondary/50 transition-colors border-b border-border last:border-0"
                >
                  <span className="text-xl">🛕</span>
                  <div className="text-left">
                    <p className="text-sm font-medium text-foreground">{temple.name}</p>
                    <p className="text-xs text-muted-foreground">{temple.city}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tag Family Members */}
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            <Users className="w-4 h-4 inline mr-1" /> Tag Family Members
          </label>
          <button
            onClick={() => setShowMemberPicker(!showMemberPicker)}
            className="w-full p-3 bg-card rounded-xl border border-border text-left text-muted-foreground hover:border-accent transition-colors"
          >
            {taggedMembers.length > 0 
              ? `${taggedMembers.length} member(s) tagged`
              : 'Select family members...'}
          </button>

          {showMemberPicker && (
            <div className="mt-2 bg-card rounded-xl border border-border">
              {mockFamilyMembers.map(member => (
                <button
                  key={member.id}
                  onClick={() => toggleMember(member.id)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 transition-colors border-b border-border last:border-0",
                    taggedMembers.includes(member.id) ? "bg-accent/10" : "hover:bg-secondary/50"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center",
                    taggedMembers.includes(member.id) ? "bg-accent text-accent-foreground" : "bg-secondary"
                  )}>
                    {taggedMembers.includes(member.id) ? '✓' : '👤'}
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-sm font-medium text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{member.relationship}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Hashtags */}
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            <Hash className="w-4 h-4 inline mr-1" /> Hashtags
          </label>
          <div className="flex gap-2 mb-2">
            <Input
              placeholder="Add hashtag..."
              value={newTag}
              onChange={(e) => setNewTag(e.target.value.replace('#', ''))}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
              className="flex-1"
            />
            <Button variant="outline" onClick={handleAddTag}>Add</Button>
          </div>
          {hashtags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {hashtags.map(tag => (
                <span 
                  key={tag}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-full text-sm"
                >
                  {tag}
                  <button onClick={() => removeTag(tag)} className="hover:text-accent-foreground">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Suggested Tags */}
        <div>
          <p className="text-xs text-muted-foreground mb-2">Suggested:</p>
          <div className="flex flex-wrap gap-2">
            {['#TempleDarshan', '#Blessings', '#Pilgrimage', '#DivineExperience', '#Spirituality'].map(tag => (
              <button
                key={tag}
                onClick={() => !hashtags.includes(tag) && setHashtags([...hashtags, tag])}
                className={cn(
                  "px-2 py-1 rounded-full text-xs transition-colors",
                  hashtags.includes(tag) 
                    ? "bg-accent text-accent-foreground" 
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
