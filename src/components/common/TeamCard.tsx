import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Team } from '@/data/mockData';
import { ProgressRing } from './ProgressRing';
import { StatusBadge } from './StatusBadge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, FileText, CheckSquare } from 'lucide-react';

interface TeamCardProps {
  team: Team;
  className?: string;
}

export const TeamCard: React.FC<TeamCardProps> = ({ team, className }) => {
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div
      className={cn('team-card', className)}
      onClick={() => navigate(`/teams/${team.id}`)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-foreground truncate">{team.name}</h3>
            <StatusBadge status={team.status} />
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">{team.description}</p>
        </div>
        <ProgressRing progress={team.progress} size={60} strokeWidth={6} />
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {team.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-xs font-medium rounded-full bg-secondary/80 text-secondary-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Team Members */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex -space-x-2">
          {team.members.slice(0, 4).map((member) => (
            <Avatar key={member.id} className="w-8 h-8 border-2 border-card">
              <AvatarImage src={member.avatar} alt={member.name} />
              <AvatarFallback className="text-xs bg-primary/20 text-primary">
                {member.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          ))}
          {team.members.length > 4 && (
            <div className="w-8 h-8 rounded-full border-2 border-card bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
              +{team.members.length - 4}
            </div>
          )}
        </div>
        <span className="text-xs text-muted-foreground">{team.mentor}</span>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between pt-4 border-t border-border/50">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <FileText className="w-3.5 h-3.5" />
          <span>{team.submissionCount} submissions</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <CheckSquare className="w-3.5 h-3.5" />
          <span>{team.tasksCompleted}/{team.totalTasks} tasks</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span>{formatDate(team.lastUpdate)}</span>
        </div>
      </div>
    </div>
  );
};
