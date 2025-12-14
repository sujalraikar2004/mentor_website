import React from 'react';
import { cn } from '@/lib/utils';
import { Submission } from '@/data/mockData';
import { StatusBadge } from './StatusBadge';
import { Button } from '@/components/ui/button';
import { FileText, Image, Code, Video, Link as LinkIcon, MessageSquare, Download, Eye, Star } from 'lucide-react';

interface SubmissionCardProps {
  submission: Submission;
  className?: string;
  onReview?: () => void;
  onDownload?: () => void;
}

const typeIcons: Record<Submission['type'], React.ElementType> = {
  document: FileText,
  image: Image,
  code: Code,
  video: Video,
  link: LinkIcon,
};

const typeColors: Record<Submission['type'], string> = {
  document: 'bg-blue-500/20 text-blue-400',
  image: 'bg-pink-500/20 text-pink-400',
  code: 'bg-emerald-500/20 text-emerald-400',
  video: 'bg-purple-500/20 text-purple-400',
  link: 'bg-cyan-500/20 text-cyan-400',
};

export const SubmissionCard: React.FC<SubmissionCardProps> = ({
  submission,
  className,
  onReview,
  onDownload,
}) => {
  const Icon = typeIcons[submission.type];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={cn('submission-card', className)}>
      {/* Thumbnail / Preview */}
      {submission.thumbnail ? (
        <div className="relative h-40 overflow-hidden rounded-t-lg">
          <img
            src={submission.thumbnail}
            alt={submission.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
          <div className="absolute top-3 right-3">
            <StatusBadge status={submission.status} />
          </div>
          <div className={cn(
            'absolute bottom-3 left-3 w-8 h-8 rounded-lg flex items-center justify-center',
            typeColors[submission.type]
          )}>
            <Icon className="w-4 h-4" />
          </div>
        </div>
      ) : (
        <div className="h-32 rounded-t-lg bg-gradient-to-br from-secondary to-muted flex items-center justify-center relative">
          <div className={cn(
            'w-16 h-16 rounded-2xl flex items-center justify-center',
            typeColors[submission.type]
          )}>
            <Icon className="w-8 h-8" />
          </div>
          <div className="absolute top-3 right-3">
            <StatusBadge status={submission.status} />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-1 line-clamp-1">{submission.title}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{submission.description}</p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          <span>by {submission.submittedBy}</span>
          <span>{formatDate(submission.submittedAt)}</span>
        </div>

        {/* Score if available */}
        {submission.score !== undefined && (
          <div className="flex items-center gap-1 mb-4">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold text-foreground">{submission.score}/10</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            className="flex-1 gap-1.5"
            onClick={onReview}
          >
            <Eye className="w-4 h-4" />
            Review
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground"
            onClick={onDownload}
          >
            <Download className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MessageSquare className="w-4 h-4" />
            <span className="text-xs">{submission.comments.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
