import React from 'react';
import { cn } from '@/lib/utils';
import { Activity } from '@/data/mockData';
import { FileText, MessageSquare, CheckSquare, Megaphone, LogIn, Eye } from 'lucide-react';

interface ActivityFeedProps {
  activities: Activity[];
  className?: string;
  maxItems?: number;
}

const activityIcons: Record<Activity['type'], React.ElementType> = {
  submission: FileText,
  comment: MessageSquare,
  task: CheckSquare,
  announcement: Megaphone,
  login: LogIn,
  review: Eye,
};

const activityColors: Record<Activity['type'], string> = {
  submission: 'bg-blue-500/20 text-blue-400',
  comment: 'bg-purple-500/20 text-purple-400',
  task: 'bg-emerald-500/20 text-emerald-400',
  announcement: 'bg-orange-500/20 text-orange-400',
  login: 'bg-gray-500/20 text-gray-400',
  review: 'bg-cyan-500/20 text-cyan-400',
};

export const ActivityFeed: React.FC<ActivityFeedProps> = ({
  activities,
  className,
  maxItems = 10,
}) => {
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className={cn('space-y-0', className)}>
      {activities.slice(0, maxItems).map((activity, index) => {
        const Icon = activityIcons[activity.type];
        
        return (
          <div
            key={activity.id}
            className={cn(
              'activity-item animate-in',
              index === activities.length - 1 && 'pb-0 border-l-transparent'
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start gap-3">
              <div className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                activityColors[activity.type]
              )}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-medium text-sm text-foreground">{activity.title}</span>
                  {activity.teamName && (
                    <span className="text-xs text-primary font-medium">{activity.teamName}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1">{activity.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  <img
                    src={activity.userAvatar}
                    alt={activity.user}
                    className="w-4 h-4 rounded-full"
                  />
                  <span className="text-xs text-muted-foreground">{activity.user}</span>
                  <span className="text-xs text-muted-foreground/50">•</span>
                  <span className="text-xs text-muted-foreground">{formatTimestamp(activity.timestamp)}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
