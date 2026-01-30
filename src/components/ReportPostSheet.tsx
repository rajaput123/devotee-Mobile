import { useState } from 'react';
import { AlertTriangle, CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface ReportPostSheetProps {
  isOpen: boolean;
  onClose: () => void;
  postId: string;
}

const reportReasons = [
  { id: 'spam', label: 'Spam', description: 'Misleading or repetitive content' },
  { id: 'inappropriate', label: 'Inappropriate Content', description: 'Offensive or harmful material' },
  { id: 'false', label: 'False Information', description: 'Inaccurate or misleading claims' },
  { id: 'other', label: 'Other', description: 'Report for another reason' },
];

export function ReportPostSheet({ isOpen, onClose, postId }: ReportPostSheetProps) {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!selectedReason) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Auto close after success
    setTimeout(() => {
      onClose();
      // Reset state
      setSelectedReason(null);
      setAdditionalInfo('');
      setIsSubmitted(false);
    }, 2000);
  };

  const handleClose = () => {
    onClose();
    // Reset after close animation
    setTimeout(() => {
      setSelectedReason(null);
      setAdditionalInfo('');
      setIsSubmitted(false);
    }, 300);
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleClose}>
      <SheetContent side="bottom" className="h-[80vh] rounded-t-2xl">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SheetHeader>
                <SheetTitle className="font-serif flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Report Post
                </SheetTitle>
              </SheetHeader>

              <div className="py-6 space-y-6">
                <p className="text-sm text-muted-foreground">
                  Why are you reporting this post? Your report is anonymous.
                </p>

                {/* Reason Selection */}
                <div className="space-y-2">
                  {reportReasons.map((reason) => (
                    <button
                      key={reason.id}
                      onClick={() => setSelectedReason(reason.id)}
                      className={cn(
                        "w-full flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left",
                        selectedReason === reason.id
                          ? "border-destructive bg-destructive/5"
                          : "border-border hover:border-destructive/30"
                      )}
                    >
                      <div className={cn(
                        "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5",
                        selectedReason === reason.id
                          ? "border-destructive bg-destructive"
                          : "border-muted-foreground"
                      )}>
                        {selectedReason === reason.id && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{reason.label}</p>
                        <p className="text-sm text-muted-foreground">{reason.description}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Additional Info */}
                {selectedReason && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden"
                  >
                    <label className="text-sm font-medium text-foreground block mb-2">
                      Additional Information (Optional)
                    </label>
                    <Textarea
                      placeholder="Provide more details about your report..."
                      value={additionalInfo}
                      onChange={(e) => setAdditionalInfo(e.target.value)}
                      className="min-h-[80px] resize-none"
                    />
                  </motion.div>
                )}

                {/* Submit Button */}
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={handleSubmit}
                  disabled={!selectedReason || isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-destructive-foreground/30 border-t-destructive-foreground rounded-full animate-spin" />
                  ) : (
                    'Submit Report'
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  False reports may result in action being taken on your account.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6"
              >
                <CheckCircle className="w-10 h-10 text-green-600" />
              </motion.div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                Report Submitted
              </h3>
              <p className="text-muted-foreground text-sm">
                Thank you for helping keep our community safe.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
}
