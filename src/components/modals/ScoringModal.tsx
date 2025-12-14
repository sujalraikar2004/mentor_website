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
import { Slider } from '@/components/ui/slider';
import { Team } from '@/data/mockData';
import { ProgressRing } from '@/components/common/ProgressRing';
import { Trophy, Lightbulb, Code, Palette, Zap, Presentation } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ScoringModalProps {
  team: Team | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (scores: Record<string, number>, notes: string) => void;
}

const scoringCategories = [
  { id: 'originality', label: 'Originality', icon: Lightbulb, description: 'Uniqueness and creativity of the idea' },
  { id: 'technical', label: 'Technical Complexity', icon: Code, description: 'Quality of implementation and code' },
  { id: 'design', label: 'Design & UX', icon: Palette, description: 'User experience and visual design' },
  { id: 'impact', label: 'Impact', icon: Zap, description: 'Potential real-world impact and usefulness' },
  { id: 'presentation', label: 'Presentation', icon: Presentation, description: 'Quality of demo and pitch' },
];

export const ScoringModal: React.FC<ScoringModalProps> = ({
  team,
  open,
  onClose,
  onSubmit,
}) => {
  const [scores, setScores] = useState<Record<string, number>>({
    originality: 7,
    technical: 7,
    design: 7,
    impact: 7,
    presentation: 7,
  });
  const [notes, setNotes] = useState('');

  const totalScore = Math.round(
    Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length * 10
  );

  const handleSubmit = () => {
    onSubmit(scores, notes);
    toast.success('Score submitted!', {
      description: `Total score: ${totalScore}%`,
    });
    onClose();
  };

  if (!team) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-card border-border max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Trophy className="w-5 h-5 text-yellow-400" />
            Score Team: {team.name}
          </DialogTitle>
          <DialogDescription>
            Rate each category from 1-10. The final score will be calculated as an average.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-6">
          {/* Total Score Preview */}
          <div className="flex items-center justify-center p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
            <div className="text-center">
              <ProgressRing progress={totalScore} size={100} strokeWidth={10} />
              <p className="mt-2 text-sm text-muted-foreground">Overall Score</p>
            </div>
          </div>

          {/* Scoring Categories */}
          <div className="space-y-6">
            {scoringCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">{category.label}</Label>
                        <p className="text-xs text-muted-foreground">{category.description}</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-foreground w-12 text-right">
                      {scores[category.id]}/10
                    </span>
                  </div>
                  <Slider
                    value={[scores[category.id]]}
                    onValueChange={([value]) => setScores({ ...scores, [category.id]: value })}
                    min={1}
                    max={10}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Poor</span>
                    <span>Average</span>
                    <span>Excellent</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label>Additional Notes (Optional)</Label>
            <Textarea
              placeholder="Any additional comments or feedback for the judges..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[100px] bg-secondary/50 border-border/50"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="gap-2 bg-gradient-to-r from-spark-magenta via-spark-purple to-spark-cyan text-white"
          >
            <Trophy className="w-4 h-4" />
            Submit Score
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
