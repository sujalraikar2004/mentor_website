import React, { useState } from 'react';
import { Comment } from '@/data/mockData';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, MessageSquare, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface CommentThreadProps {
  comments: Comment[];
  onAddComment?: (content: string, type: Comment['type']) => void;
  className?: string;
}

const commentTypeConfig: Record<Comment['type'], { icon: React.ElementType; color: string; label: string }> = {
  feedback: { icon: MessageSquare, color: 'text-blue-400 bg-blue-500/20', label: 'Feedback' },
  question: { icon: HelpCircle, color: 'text-yellow-400 bg-yellow-500/20', label: 'Question' },
  approval: { icon: CheckCircle, color: 'text-spark-success bg-spark-success/20', label: 'Approval' },
  rejection: { icon: XCircle, color: 'text-destructive bg-destructive/20', label: 'Rejection' },
};

export const CommentThread: React.FC<CommentThreadProps> = ({
  comments,
  onAddComment,
  className,
}) => {
  const [newComment, setNewComment] = useState('');
  const [commentType, setCommentType] = useState<Comment['type']>('feedback');

  const handleSubmit = () => {
    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }
    onAddComment?.(newComment, commentType);
    setNewComment('');
    toast.success('Comment added!');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Comment List */}
      {comments.length === 0 ? (
        <div className="text-center py-8">
          <MessageSquare className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No comments yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => {
            const config = commentTypeConfig[comment.type];
            const Icon = config.icon;
            
            return (
              <div key={comment.id} className="flex gap-3 animate-in">
                <Avatar className="h-8 w-8 border border-border/50">
                  <AvatarImage src={comment.authorAvatar} />
                  <AvatarFallback className="text-xs">
                    {comment.author.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm text-foreground">{comment.author}</span>
                    <span className={cn(
                      'flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium',
                      config.color
                    )}>
                      <Icon className="w-3 h-3" />
                      {config.label}
                    </span>
                    <span className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{comment.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Comment */}
      {onAddComment && (
        <div className="pt-4 border-t border-border/50">
          <div className="flex gap-2 mb-3">
            {(Object.keys(commentTypeConfig) as Comment['type'][]).map((type) => {
              const config = commentTypeConfig[type];
              const Icon = config.icon;
              return (
                <button
                  key={type}
                  onClick={() => setCommentType(type)}
                  className={cn(
                    'flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-all',
                    commentType === type
                      ? config.color
                      : 'text-muted-foreground hover:bg-secondary/50'
                  )}
                >
                  <Icon className="w-3 h-3" />
                  {config.label}
                </button>
              );
            })}
          </div>
          <div className="flex gap-2">
            <Textarea
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[80px] bg-secondary/30 border-border/50 resize-none"
            />
          </div>
          <div className="flex justify-end mt-2">
            <Button onClick={handleSubmit} size="sm" className="gap-1">
              <Send className="w-3 h-3" />
              Post Comment
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
