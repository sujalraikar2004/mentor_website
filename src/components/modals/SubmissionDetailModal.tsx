import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Submission, mockTeams } from '@/data/mockData';
import { StatusBadge } from '@/components/common/StatusBadge';
import { CommentThread } from '@/components/common/CommentThread';
import { 
  Download, 
  ExternalLink, 
  FileText, 
  Image, 
  Code, 
  Video, 
  Link as LinkIcon,
  Star,
  Calendar,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SubmissionDetailModalProps {
  submission: Submission | null;
  open: boolean;
  onClose: () => void;
  onReview: () => void;
}

const typeIcons: Record<Submission['type'], React.ElementType> = {
  document: FileText,
  image: Image,
  code: Code,
  video: Video,
  link: LinkIcon,
};

export const SubmissionDetailModal: React.FC<SubmissionDetailModalProps> = ({
  submission,
  open,
  onClose,
  onReview,
}) => {
  const [activeTab, setActiveTab] = useState('preview');

  if (!submission) return null;

  const team = mockTeams.find(t => t.id === submission.teamId);
  const Icon = typeIcons[submission.type];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleAddComment = (content: string, type: string) => {
    // In a real app, this would call an API
    console.log('Adding comment:', { content, type });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="flex items-center gap-3 text-xl">
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center',
                  submission.type === 'document' && 'bg-blue-500/20 text-blue-400',
                  submission.type === 'image' && 'bg-pink-500/20 text-pink-400',
                  submission.type === 'code' && 'bg-emerald-500/20 text-emerald-400',
                  submission.type === 'video' && 'bg-purple-500/20 text-purple-400',
                  submission.type === 'link' && 'bg-cyan-500/20 text-cyan-400',
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                {submission.title}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">{submission.description}</p>
            </div>
            <StatusBadge status={submission.status} />
          </div>
        </DialogHeader>

        {/* Meta Info */}
        <div className="flex flex-wrap gap-4 py-3 border-y border-border/50">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="w-4 h-4" />
            <span>by {submission.submittedBy}</span>
          </div>
          {team && (
            <div className="flex items-center gap-2 text-sm text-primary">
              <span>{team.name}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(submission.submittedAt)}</span>
          </div>
          {submission.score !== undefined && (
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold text-foreground">{submission.score}/10</span>
            </div>
          )}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="bg-secondary/50">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="comments">Comments ({submission.comments.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="mt-4 space-y-4">
            {/* Preview Area */}
            {submission.thumbnail ? (
              <div className="relative rounded-xl overflow-hidden bg-secondary aspect-video">
                <img
                  src={submission.thumbnail}
                  alt={submission.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 rounded-xl bg-secondary/50 border border-border/50">
                <Icon className="w-16 h-16 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">No preview available</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2 flex-1">
                <Download className="w-4 h-4" />
                Download
              </Button>
              <Button variant="outline" className="gap-2 flex-1">
                <ExternalLink className="w-4 h-4" />
                Open Original
              </Button>
              <Button onClick={onReview} className="gap-2 flex-1 bg-primary">
                Review Submission
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="comments" className="mt-4">
            <CommentThread
              comments={submission.comments}
              onAddComment={handleAddComment}
            />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
