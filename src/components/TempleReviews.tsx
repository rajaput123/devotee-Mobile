import { useState } from 'react';
import { Star, ThumbsUp, Flag, Send, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  text: string;
  helpful: number;
  isHelpful: boolean;
}

interface TempleReviewsProps {
  templeId: string;
  rating: number;
  reviewCount: number;
}

const mockReviews: Review[] = [
  {
    id: 'r1',
    userName: 'Lakshmi Devi',
    rating: 5,
    date: '2 weeks ago',
    text: 'Divine experience! The temple is beautifully maintained and the staff is very helpful. The morning aarti is a must-attend.',
    helpful: 24,
    isHelpful: false,
  },
  {
    id: 'r2',
    userName: 'Ramesh Kumar',
    rating: 4,
    date: '1 month ago',
    text: 'Great temple with excellent facilities. The darshan queue was well-organized. Only wish there was more parking space.',
    helpful: 18,
    isHelpful: false,
  },
  {
    id: 'r3',
    userName: 'Priya Sharma',
    rating: 5,
    date: '2 months ago',
    text: 'Visited during Navratri and it was magical! The decorations and special poojas were breathtaking. Highly recommend visiting during festivals.',
    helpful: 42,
    isHelpful: true,
  },
];

export function TempleReviews({ templeId, rating, reviewCount }: TempleReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [newReview, setNewReview] = useState('');
  const [newRating, setNewRating] = useState(0);
  const [isAddingReview, setIsAddingReview] = useState(false);

  const handleHelpful = (reviewId: string) => {
    setReviews(reviews.map(review => {
      if (review.id === reviewId) {
        return {
          ...review,
          helpful: review.isHelpful ? review.helpful - 1 : review.helpful + 1,
          isHelpful: !review.isHelpful,
        };
      }
      return review;
    }));
  };

  const handleSubmitReview = () => {
    if (newReview.trim() && newRating > 0) {
      const review: Review = {
        id: `r${Date.now()}`,
        userName: 'You',
        rating: newRating,
        date: 'Just now',
        text: newReview,
        helpful: 0,
        isHelpful: false,
      };
      setReviews([review, ...reviews]);
      setNewReview('');
      setNewRating(0);
      setIsAddingReview(false);
    }
  };

  const ratingBreakdown = [
    { stars: 5, percent: 70 },
    { stars: 4, percent: 20 },
    { stars: 3, percent: 7 },
    { stars: 2, percent: 2 },
    { stars: 1, percent: 1 },
  ];

  return (
    <div className="px-4 py-4 space-y-6">
      {/* Rating Summary */}
      <div className="flex gap-6 items-start">
        <div className="text-center">
          <p className="text-4xl font-bold text-foreground">{rating}</p>
          <div className="flex gap-0.5 justify-center my-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                className={cn(
                  "w-4 h-4",
                  star <= Math.floor(rating) ? "fill-accent text-accent" : "text-muted"
                )} 
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{reviewCount.toLocaleString()} reviews</p>
        </div>
        <div className="flex-1 space-y-1">
          {ratingBreakdown.map(({ stars, percent }) => (
            <div key={stars} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-3">{stars}</span>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent rounded-full transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground w-8">{percent}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Review Button */}
      <Sheet open={isAddingReview} onOpenChange={setIsAddingReview}>
        <SheetTrigger asChild>
          <Button variant="outline" className="w-full">
            <Star className="w-4 h-4 mr-2" />
            Write a Review
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[70vh] rounded-t-2xl">
          <SheetHeader>
            <SheetTitle className="font-serif">Write Your Review</SheetTitle>
          </SheetHeader>
          <div className="py-6 space-y-6">
            {/* Star Rating */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-3">Your Rating</label>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setNewRating(star)}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star 
                      className={cn(
                        "w-8 h-8 transition-colors",
                        star <= newRating ? "fill-accent text-accent" : "text-muted-foreground"
                      )} 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review Text */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Your Experience</label>
              <Textarea
                placeholder="Share your experience at this temple..."
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                className="min-h-[120px] resize-none"
              />
            </div>

            {/* Submit */}
            <Button 
              variant="gold" 
              className="w-full"
              onClick={handleSubmitReview}
              disabled={!newReview.trim() || newRating === 0}
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Review
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="font-serif text-lg font-semibold text-foreground">Recent Reviews</h3>
        <AnimatePresence>
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-card rounded-xl border border-border"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-medium text-foreground">{review.userName}</p>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        className={cn(
                          "w-3 h-3",
                          star <= review.rating ? "fill-accent text-accent" : "text-muted"
                        )} 
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{review.text}</p>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleHelpful(review.id)}
                      className={cn(
                        "flex items-center gap-1.5 text-sm transition-colors",
                        review.isHelpful ? "text-accent" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <ThumbsUp className={cn("w-4 h-4", review.isHelpful && "fill-current")} />
                      <span>Helpful ({review.helpful})</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                      <Flag className="w-4 h-4" />
                      <span>Report</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
