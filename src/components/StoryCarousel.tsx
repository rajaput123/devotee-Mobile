import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Send, MoreHorizontal, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Story {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  isVerified: boolean;
  isTemple: boolean;
  images: { url: string; caption?: string }[];
  createdAt: Date;
  isViewed: boolean;
}

interface StoryCarouselProps {
  onCreateStory?: () => void;
}

const mockStories: Story[] = [
  {
    id: 's1',
    userId: 'temple1',
    userName: 'Tirupati Temple',
    isVerified: true,
    isTemple: true,
    images: [{ url: '/placeholder.svg', caption: 'Morning Suprabhatam' }],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isViewed: false,
  },
  {
    id: 's2',
    userId: 'temple2',
    userName: 'Meenakshi Temple',
    isVerified: true,
    isTemple: true,
    images: [{ url: '/placeholder.svg', caption: 'Festival Decorations' }],
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    isViewed: false,
  },
  {
    id: 's3',
    userId: 'u1',
    userName: 'Lakshmi Devi',
    isVerified: false,
    isTemple: false,
    images: [{ url: '/placeholder.svg', caption: 'Divine Darshan' }],
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    isViewed: true,
  },
  {
    id: 's4',
    userId: 'temple3',
    userName: 'Siddhivinayak',
    isVerified: true,
    isTemple: true,
    images: [{ url: '/placeholder.svg', caption: 'Evening Aarti' }],
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    isViewed: true,
  },
];

export function StoryCarousel({ onCreateStory }: StoryCarouselProps) {
  const [stories, setStories] = useState<Story[]>(mockStories);
  const [viewingStory, setViewingStory] = useState<Story | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleViewStory = (story: Story) => {
    setViewingStory(story);
    setCurrentImageIndex(0);
    // Mark as viewed
    setStories(stories.map(s => 
      s.id === story.id ? { ...s, isViewed: true } : s
    ));
  };

  const handleCloseStory = () => {
    setViewingStory(null);
    setCurrentImageIndex(0);
  };

  const handlePrevStory = () => {
    if (!viewingStory) return;
    const currentIdx = stories.findIndex(s => s.id === viewingStory.id);
    if (currentIdx > 0) {
      setViewingStory(stories[currentIdx - 1]);
      setCurrentImageIndex(0);
    }
  };

  const handleNextStory = () => {
    if (!viewingStory) return;
    const currentIdx = stories.findIndex(s => s.id === viewingStory.id);
    if (currentIdx < stories.length - 1) {
      setViewingStory(stories[currentIdx + 1]);
      setCurrentImageIndex(0);
    } else {
      handleCloseStory();
    }
  };

  return (
    <>
      {/* Story Circles */}
      <div className="flex gap-3 px-4 py-3 overflow-x-auto scrollbar-hide">
        {/* Add Story Button */}
        <button 
          onClick={onCreateStory}
          className="flex flex-col items-center gap-1 flex-shrink-0"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center border-2 border-dashed border-accent">
              <Plus className="w-6 h-6 text-accent" />
            </div>
          </div>
          <span className="text-xs text-muted-foreground">Your Story</span>
        </button>

        {/* Story Items */}
        {stories.map((story) => (
          <button
            key={story.id}
            onClick={() => handleViewStory(story)}
            className="flex flex-col items-center gap-1 flex-shrink-0"
          >
            <div className={cn(
              "w-16 h-16 rounded-full p-0.5",
              story.isViewed 
                ? "bg-muted" 
                : story.isTemple 
                  ? "bg-gradient-to-br from-accent to-saffron"
                  : "bg-gradient-to-br from-primary to-maroon"
            )}>
              <div className="w-full h-full rounded-full bg-background p-0.5">
                <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center overflow-hidden">
                  {story.userAvatar ? (
                    <img src={story.userAvatar} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-lg">{story.isTemple ? '🛕' : story.userName[0]}</span>
                  )}
                </div>
              </div>
            </div>
            <span className={cn(
              "text-xs truncate w-16 text-center",
              story.isViewed ? "text-muted-foreground" : "text-foreground font-medium"
            )}>
              {story.userName.split(' ')[0]}
            </span>
          </button>
        ))}
      </div>

      {/* Story Viewer Modal */}
      <AnimatePresence>
        {viewingStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
            onPointerDown={() => setIsPaused(true)}
            onPointerUp={() => setIsPaused(false)}
          >
            {/* Progress Bars */}
            <div className="absolute top-4 left-4 right-4 z-10 flex gap-1 safe-area-top">
              {viewingStory.images.map((_, idx) => (
                <div key={idx} className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-white"
                    initial={{ width: idx < currentImageIndex ? '100%' : '0%' }}
                    animate={{ 
                      width: idx === currentImageIndex && !isPaused ? '100%' : 
                             idx < currentImageIndex ? '100%' : '0%' 
                    }}
                    transition={{ 
                      duration: idx === currentImageIndex ? 5 : 0,
                      ease: 'linear'
                    }}
                    onAnimationComplete={() => {
                      if (idx === currentImageIndex && !isPaused) {
                        if (currentImageIndex < viewingStory.images.length - 1) {
                          setCurrentImageIndex(currentImageIndex + 1);
                        } else {
                          handleNextStory();
                        }
                      }
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Header */}
            <div className="absolute top-10 left-4 right-4 z-10 flex items-center gap-3 safe-area-top">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-lg">{viewingStory.isTemple ? '🛕' : viewingStory.userName[0]}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <p className="text-white font-medium">{viewingStory.userName}</p>
                  {viewingStory.isVerified && (
                    <div className="w-4 h-4 rounded-full bg-accent flex items-center justify-center">
                      <span className="text-xs">✓</span>
                    </div>
                  )}
                </div>
                <p className="text-white/60 text-xs">
                  {Math.round((Date.now() - viewingStory.createdAt.getTime()) / (1000 * 60 * 60))}h ago
                </p>
              </div>
              <button 
                onClick={handleCloseStory}
                className="p-2 text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Areas */}
            <button 
              className="absolute left-0 top-0 bottom-0 w-1/3 z-10"
              onClick={handlePrevStory}
            />
            <button 
              className="absolute right-0 top-0 bottom-0 w-1/3 z-10"
              onClick={handleNextStory}
            />

            {/* Story Image */}
            <img 
              src={viewingStory.images[currentImageIndex].url}
              alt=""
              className="w-full h-full object-cover"
            />

            {/* Caption */}
            {viewingStory.images[currentImageIndex].caption && (
              <div className="absolute bottom-20 left-4 right-4 z-10">
                <p className="text-white text-center bg-black/40 backdrop-blur-sm rounded-lg px-4 py-2">
                  {viewingStory.images[currentImageIndex].caption}
                </p>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-2 safe-area-bottom">
              <input 
                type="text"
                placeholder="Send a blessing..."
                className="flex-1 h-10 px-4 bg-white/20 backdrop-blur-sm rounded-full text-white placeholder:text-white/60 text-sm"
              />
              <button className="p-2 text-white">
                <Heart className="w-6 h-6" />
              </button>
              <button className="p-2 text-white">
                <Send className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
