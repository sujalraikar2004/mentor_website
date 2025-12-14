import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Megaphone, Users, Calendar, Send, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnnouncementPreviewModalProps {
  open: boolean;
  onClose: () => void;
  onSend: () => void;
  announcement: {
    title: string;
    content: string;
    audience: string;
    priority: string;
    scheduleEnabled: boolean;
    scheduleDate: string;
  };
}

const priorityColors: Record<string, string> = {
  low: 'bg-muted text-muted-foreground',
  normal: 'bg-blue-500/20 text-blue-400',
  high: 'bg-orange-500/20 text-orange-400',
  urgent: 'bg-destructive/20 text-destructive',
};

export const AnnouncementPreviewModal: React.FC<AnnouncementPreviewModalProps> = ({
  open,
  onClose,
  onSend,
  announcement,
}) => {
  const audienceLabels: Record<string, string> = {
    all: 'Everyone (Teams & Mentors)',
    teams: 'Teams Only',
    mentors: 'Mentors Only',
    selected: 'Selected Teams',
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-primary" />
            Preview Announcement
          </DialogTitle>
          <DialogDescription>
            Review your announcement before sending
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          {/* Header Info */}
          <div className="flex items-center gap-3">
            <Badge className={cn('text-xs', priorityColors[announcement.priority])}>
              {announcement.priority}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="w-3 h-3" />
              <span>{audienceLabels[announcement.audience] || announcement.audience}</span>
            </div>
          </div>

          {/* Preview Card */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 border border-primary/20">
            <h3 className="font-semibold text-lg text-foreground mb-2">
              {announcement.title || 'Untitled Announcement'}
            </h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {announcement.content || 'No content'}
            </p>
          </div>

          {/* Schedule Info */}
          {announcement.scheduleEnabled && announcement.scheduleDate && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50 border border-border/50">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Scheduled for: {new Date(announcement.scheduleDate).toLocaleString()}
              </span>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Edit
          </Button>
          <Button
            onClick={onSend}
            className="gap-2"
          >
            {announcement.scheduleEnabled ? (
              <>
                <Clock className="w-4 h-4" />
                Schedule
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Now
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
