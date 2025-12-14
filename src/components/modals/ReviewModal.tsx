import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Submission } from '@/data/mockData';
import { StatusBadge } from '@/components/common/StatusBadge';
import { CheckCircle, XCircle, AlertCircle, Star } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ReviewModalProps {
  submission: Submission | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (decision: 'approved' | 'rejected' | 'needs-revision', feedback: string, score?: number) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  submission,
  open,
  onClose,
  onSubmit,
}) => {
  const [decision, setDecision] = useState<'approved' | 'rejected' | 'needs-revision'>('approved');
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(8);
  const [hoveredStar, setHoveredStar] = useState(0);

  const handleSubmit = () => {
    if (!feedback.trim()) {
      toast.error('Please provide feedback');
      return;
    }
    onSubmit(decision, feedback, decision === 'approved' ? score : undefined);
    setFeedback('');
    setScore(8);
    onClose();
  };

  if (!submission) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            Review Submission
            <StatusBadge status={submission.status} />
          </DialogTitle>
          <DialogDescription>
            {submission.title} by {submission.submittedBy}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Preview */}
          {submission.thumbnail && (
            <div className="relative h-48 rounded-lg overflow-hidden bg-secondary">
              <img
                src={submission.thumbnail}
                alt={submission.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Description */}
          <div>
            <Label className="text-muted-foreground text-sm">Description</Label>
            <p className="text-foreground mt-1">{submission.description}</p>
          </div>

          {/* Decision */}
          <div className="space-y-3">
            <Label>Decision</Label>
            <RadioGroup
              value={decision}
              onValueChange={(v) => setDecision(v as typeof decision)}
              className="grid grid-cols-3 gap-3"
            >
              <label
                className={cn(
                  'flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all',
                  decision === 'approved'
                    ? 'border-spark-success bg-spark-success/10'
                    : 'border-border hover:border-spark-success/50'
                )}
              >
                <RadioGroupItem value="approved" className="sr-only" />
                <CheckCircle className={cn(
                  'w-5 h-5',
                  decision === 'approved' ? 'text-spark-success' : 'text-muted-foreground'
                )} />
                <span className={cn(
                  'font-medium text-sm',
                  decision === 'approved' ? 'text-spark-success' : 'text-muted-foreground'
                )}>Approve</span>
              </label>

              <label
                className={cn(
                  'flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all',
                  decision === 'needs-revision'
                    ? 'border-spark-warning bg-spark-warning/10'
                    : 'border-border hover:border-spark-warning/50'
                )}
              >
                <RadioGroupItem value="needs-revision" className="sr-only" />
                <AlertCircle className={cn(
                  'w-5 h-5',
                  decision === 'needs-revision' ? 'text-spark-warning' : 'text-muted-foreground'
                )} />
                <span className={cn(
                  'font-medium text-sm',
                  decision === 'needs-revision' ? 'text-spark-warning' : 'text-muted-foreground'
                )}>Revision</span>
              </label>

              <label
                className={cn(
                  'flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all',
                  decision === 'rejected'
                    ? 'border-destructive bg-destructive/10'
                    : 'border-border hover:border-destructive/50'
                )}
              >
                <RadioGroupItem value="rejected" className="sr-only" />
                <XCircle className={cn(
                  'w-5 h-5',
                  decision === 'rejected' ? 'text-destructive' : 'text-muted-foreground'
                )} />
                <span className={cn(
                  'font-medium text-sm',
                  decision === 'rejected' ? 'text-destructive' : 'text-muted-foreground'
                )}>Reject</span>
              </label>
            </RadioGroup>
          </div>

          {/* Score (only for approved) */}
          {decision === 'approved' && (
            <div className="space-y-3">
              <Label>Score (1-10)</Label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setScore(star)}
                    onMouseEnter={() => setHoveredStar(star)}
                    onMouseLeave={() => setHoveredStar(0)}
                    className="p-0.5 transition-transform hover:scale-110"
                  >
                    <Star
                      className={cn(
                        'w-6 h-6 transition-colors',
                        (hoveredStar || score) >= star
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-muted-foreground'
                      )}
                    />
                  </button>
                ))}
                <span className="ml-3 text-lg font-bold text-foreground">{score}/10</span>
              </div>
            </div>
          )}

          {/* Feedback */}
          <div className="space-y-2">
            <Label>Feedback *</Label>
            <Textarea
              placeholder={
                decision === 'approved'
                  ? 'Great work! What specific aspects stood out?'
                  : decision === 'needs-revision'
                  ? 'What changes need to be made before approval?'
                  : 'Please explain why this submission is being rejected...'
              }
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="min-h-[120px] bg-secondary/50 border-border/50"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className={cn(
              decision === 'approved' && 'bg-spark-success hover:bg-spark-success/90',
              decision === 'needs-revision' && 'bg-spark-warning hover:bg-spark-warning/90',
              decision === 'rejected' && 'bg-destructive hover:bg-destructive/90'
            )}
          >
            Submit Review
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
