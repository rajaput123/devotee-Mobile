import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, MapPin, Camera, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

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
}

interface Comment {
  id: string;
  userName: string;
  text: string;
  createdAt: string;
}

const mockPosts: SocialPost[] = [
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
  },
];

interface SocialFeedProps {
  onCreatePost?: () => void;
}

export function SocialFeed({ onCreatePost }: SocialFeedProps) {
  const [posts, setPosts] = useState<SocialPost[]>(mockPosts);
  const [expandedComments, setExpandedComments] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');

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

  const handleAddComment = (postId: string) => {
    if (!newComment.trim()) return;
    
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [
            ...post.comments,
            { id: `c${Date.now()}`, userName: 'You', text: newComment, createdAt: 'Just now' }
          ],
        };
      }
      return post;
    }));
    setNewComment('');
  };

  const toggleComments = (postId: string) => {
    setExpandedComments(expandedComments === postId ? null : postId);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-xl font-semibold text-foreground">Temple Stories</h1>
          <Button variant="gold" size="sm" onClick={onCreatePost}>
            <Camera className="w-4 h-4 mr-1" /> Share
          </Button>
        </div>
      </div>

      {/* Feed */}
      <div className="divide-y divide-border">
        {posts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card"
          >
            {/* Post Header */}
            <div className="flex items-center gap-3 p-4 pb-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-lg">🙏</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{post.userName}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{post.templeName}, {post.templeLocation}</span>
                </div>
              </div>
              <button className="p-2 text-muted-foreground hover:text-foreground">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Seva Badge */}
            {post.sevaName && (
              <div className="px-4 pb-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent">
                  🛕 {post.sevaName}
                </span>
              </div>
            )}

            {/* Image */}
            <div className="aspect-square bg-secondary relative">
              <img 
                src={post.images[0]} 
                alt="Temple experience"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 p-4 pb-2">
              <button 
                onClick={() => handleBless(post.id)}
                className={cn(
                  "flex items-center gap-1.5 transition-all",
                  post.isBlessedByMe ? "text-accent" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <motion.span
                  key={post.isBlessedByMe ? 'blessed' : 'not-blessed'}
                  initial={{ scale: 1 }}
                  animate={{ scale: post.isBlessedByMe ? [1, 1.3, 1] : 1 }}
                  className="text-xl"
                >
                  🙏
                </motion.span>
                <span className="text-sm font-medium">{post.blessings}</span>
              </button>
              <button 
                onClick={() => toggleComments(post.id)}
                className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{post.comments.length}</span>
              </button>
              <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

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
            <div className="px-4 pb-2 flex flex-wrap gap-1">
              {post.tags.map(tag => (
                <span key={tag} className="text-xs text-accent">{tag}</span>
              ))}
            </div>

            {/* Timestamp */}
            <p className="px-4 pb-3 text-xs text-muted-foreground">{post.createdAt}</p>

            {/* Comments Section */}
            <AnimatePresence>
              {expandedComments === post.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-border overflow-hidden"
                >
                  <div className="p-4 space-y-3">
                    {post.comments.map(comment => (
                      <div key={comment.id} className="flex gap-2">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                          <span className="text-sm">🙏</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium text-foreground">{comment.userName}</span>{' '}
                            <span className="text-muted-foreground">{comment.text}</span>
                          </p>
                          <p className="text-xs text-muted-foreground">{comment.createdAt}</p>
                        </div>
                      </div>
                    ))}

                    {/* Add Comment */}
                    <div className="flex gap-2 pt-2">
                      <Input
                        placeholder="Add a blessing..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                        className="flex-1 h-9 text-sm"
                      />
                      <Button 
                        size="sm" 
                        variant="gold"
                        onClick={() => handleAddComment(post.id)}
                        disabled={!newComment.trim()}
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
