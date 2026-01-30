import { useState } from 'react';
import { Heart, MessageCircle, Share2, MapPin, Sparkles, User, MoreHorizontal, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { CommentsSheet } from './CommentsSheet';
import { ReportPostSheet } from './ReportPostSheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface SocialPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  templeName: string;
  templeLocation: string;
  sevaName?: string;
  caption: string;
  images: string[];
  blessings: number;
  comments: Comment[];
  createdAt: string;
  tags: string[];
  taggedMembers: string[];
  isBlessedByMe: boolean;
  isSaved: boolean;
}

interface Comment {
  id: string;
  userName: string;
  text: string;
  createdAt: string;
}

interface TempleExperiencesProps {
  templeId: string;
  templeName: string;
}

// Mock posts - in real app, these would be filtered by templeId/templeName
const allMockPosts: SocialPost[] = [
  {
    id: 'p1',
    userId: 'u1',
    userName: 'Lakshmi Devi',
    templeName: 'Sri Venkateswara Temple',
    templeLocation: 'Tirupati',
    sevaName: 'Suprabhatam Seva',
    caption: 'Divine morning at Tirumala! The Suprabhatam seva was a soul-stirring experience. Felt truly blessed in the presence of Lord Venkateswara. 🙏',
    images: ['/placeholder.svg'],
    blessings: 128,
    comments: [
      { id: 'c1', userName: 'Ramesh Kumar', text: 'Om Namo Venkatesaya 🙏', createdAt: '2h ago' },
      { id: 'c2', userName: 'Priya Sharma', text: 'Beautiful! Planning to visit next month', createdAt: '1h ago' },
    ],
    createdAt: '3 hours ago',
    tags: ['#Tirupati', '#Suprabhatam', '#LordVenkateswara'],
    taggedMembers: ['Ramesh Kumar', 'Suresh Kumar'],
    isBlessedByMe: false,
    isSaved: false,
  },
  {
    id: 'p2',
    userId: 'u2',
    userName: 'Arjun Reddy',
    templeName: 'Meenakshi Amman Temple',
    templeLocation: 'Madurai',
    sevaName: 'Abhishekam',
    caption: 'Family pilgrimage to Madurai. The architecture of Meenakshi Temple is breathtaking! Goddess Meenakshi blessed us all.',
    images: ['/placeholder.svg'],
    blessings: 256,
    comments: [
      { id: 'c3', userName: 'Kavitha', text: 'The gopuram is so beautiful!', createdAt: '5h ago' },
    ],
    createdAt: '6 hours ago',
    tags: ['#Madurai', '#MeenakshiTemple', '#FamilyPilgrimage'],
    taggedMembers: ['Wife', 'Children'],
    isBlessedByMe: true,
    isSaved: true,
  },
  {
    id: 'p3',
    userId: 'u3',
    userName: 'Meera Krishnan',
    templeName: 'Kashi Vishwanath Temple',
    templeLocation: 'Varanasi',
    caption: 'Witnessed the Ganga Aarti at Dashashwamedh Ghat. The spiritual energy of Varanasi is indescribable. Har Har Mahadev! 🕉️',
    images: ['/placeholder.svg'],
    blessings: 384,
    comments: [],
    createdAt: '1 day ago',
    tags: ['#Varanasi', '#GangaAarti', '#HarHarMahadev'],
    taggedMembers: [],
    isBlessedByMe: false,
    isSaved: false,
  },
  {
    id: 'p4',
    userId: 'u4',
    userName: 'Ramesh Kumar',
    templeName: 'Sri Venkateswara Temple',
    templeLocation: 'Tirupati',
    sevaName: 'VIP Darshan',
    caption: 'Finally got the darshan after years of waiting! The divine energy is overwhelming. Blessed to be here.',
    images: ['/placeholder.svg'],
    blessings: 92,
    comments: [
      { id: 'c4', userName: 'Lakshmi Devi', text: 'So happy for you!', createdAt: '1d ago' },
    ],
    createdAt: '2 days ago',
    tags: ['#Tirupati', '#Darshan', '#Blessed'],
    taggedMembers: [],
    isBlessedByMe: false,
    isSaved: false,
  },
  {
    id: 'p5',
    userId: 'u5',
    userName: 'Priya Sharma',
    templeName: 'Sri Venkateswara Temple',
    templeLocation: 'Tirupati',
    caption: 'The temple architecture is magnificent! Every corner tells a story of devotion and faith.',
    images: ['/placeholder.svg'],
    blessings: 156,
    comments: [],
    createdAt: '3 days ago',
    tags: ['#Tirupati', '#Architecture', '#Devotion'],
    taggedMembers: [],
    isBlessedByMe: true,
    isSaved: false,
  },
];

export function TempleExperiences({ templeId, templeName }: TempleExperiencesProps) {
  // Filter posts by temple name
  const [posts, setPosts] = useState<SocialPost[]>(
    allMockPosts.filter(post => post.templeName === templeName)
  );
  const [commentsSheetOpen, setCommentsSheetOpen] = useState(false);
  const [reportSheetOpen, setReportSheetOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const handleBless = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          blessings: post.isBlessedByMe ? post.blessings - 1 : post.blessings + 1,
          isBlessedByMe: !post.isBlessedByMe,
        };
      }
      return post;
    }));
  };

  const handleOpenComments = (postId: string) => {
    setSelectedPostId(postId);
    setCommentsSheetOpen(true);
  };

  const handleOpenReport = (postId: string) => {
    setSelectedPostId(postId);
    setReportSheetOpen(true);
  };

  const handleAddComment = (text: string) => {
    if (!selectedPostId) return;
    setPosts(posts.map(post => {
      if (post.id === selectedPostId) {
        return {
          ...post,
          comments: [
            ...post.comments,
            { id: `c${Date.now()}`, userName: 'You', text, createdAt: 'Just now' }
          ],
        };
      }
      return post;
    }));
  };

  const handleShare = async (post: SocialPost) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${post.userName}'s Temple Experience`,
          text: post.caption,
          url: window.location.href,
        });
      }
    } catch (err) {
      console.log('Share failed:', err);
    }
  };

  const selectedPost = posts.find(p => p.id === selectedPostId);

  return (
    <div className="px-4 py-4 space-y-4">
      {posts.length > 0 ? (
        <>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Devotee Experiences
            </h3>
            <span className="text-sm text-muted-foreground">{posts.length} posts</span>
          </div>

          <AnimatePresence>
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-xl border border-border overflow-hidden mb-4"
              >
                {/* Post Header */}
                <div className="flex items-center gap-3 p-4 pb-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{post.userName}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{post.templeLocation}</span>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-2 text-muted-foreground hover:text-foreground rounded-full hover:bg-secondary transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover">
                      <DropdownMenuItem onClick={() => handleShare(post)}>
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleOpenReport(post.id)}>
                        <Flag className="w-4 h-4 mr-2" />
                        Report Post
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Seva Badge */}
                {post.sevaName && (
                  <div className="px-4 pb-2">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent">
                      <Sparkles className="w-3 h-3" />
                      {post.sevaName}
                    </span>
                  </div>
                )}

                {/* Images */}
                {post.images.length > 0 && (
                  <div className="px-4 pb-3">
                    <div className="rounded-lg overflow-hidden bg-secondary">
                      <img 
                        src={post.images[0]} 
                        alt={post.caption}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                )}

                {/* Caption */}
                <div className="px-4 pb-2">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{post.userName}</span>{' '}
                    {post.caption}
                  </p>
                  {post.taggedMembers.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      with {post.taggedMembers.join(', ')}
                    </p>
                  )}
                </div>

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="px-4 pb-2 flex flex-wrap gap-1">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs text-accent">{tag}</span>
                    ))}
                  </div>
                )}

                {/* Timestamp */}
                <p className="px-4 pb-3 text-xs text-muted-foreground">{post.createdAt}</p>

                {/* Actions */}
                <div className="px-4 pb-4 flex items-center gap-4 border-t border-border pt-3">
                  <button
                    onClick={() => handleBless(post.id)}
                    className={cn(
                      "flex items-center gap-2 transition-colors",
                      post.isBlessedByMe ? "text-accent" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Heart className={cn("w-5 h-5", post.isBlessedByMe && "fill-current")} />
                    <span className="text-sm font-medium">{post.blessings}</span>
                  </button>
                  <button
                    onClick={() => handleOpenComments(post.id)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.comments.length}</span>
                  </button>
                  <button
                    onClick={() => handleShare(post)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </>
      ) : (
        <div className="text-center py-12">
          <Sparkles className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
          <p className="text-muted-foreground mb-2">No experiences shared yet</p>
          <p className="text-sm text-muted-foreground">
            Be the first to share your experience at this temple!
          </p>
        </div>
      )}

      {/* Comments Sheet */}
      <CommentsSheet
        isOpen={commentsSheetOpen}
        onClose={() => {
          setCommentsSheetOpen(false);
          setSelectedPostId(null);
        }}
        postId={selectedPostId || ''}
        initialComments={selectedPost?.comments || []}
        onAddComment={handleAddComment}
      />

      {/* Report Sheet */}
      <ReportPostSheet
        isOpen={reportSheetOpen}
        onClose={() => {
          setReportSheetOpen(false);
          setSelectedPostId(null);
        }}
        postId={selectedPostId}
      />
    </div>
  );
}

