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
import { Checkbox } from '@/components/ui/checkbox';
import { mockTeams, Team } from '@/data/mockData';
import { ProgressRing } from '@/components/common/ProgressRing';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Users, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface TeamAssignModalProps {
  open: boolean;
  onClose: () => void;
  mentorName: string;
  currentTeams?: string[];
}

export const TeamAssignModal: React.FC<TeamAssignModalProps> = ({
  open,
  onClose,
  mentorName,
  currentTeams = [],
}) => {
  const [selectedTeams, setSelectedTeams] = useState<string[]>(currentTeams);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTeams = mockTeams.filter(team =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleTeam = (teamId: string) => {
    setSelectedTeams(prev =>
      prev.includes(teamId)
        ? prev.filter(id => id !== teamId)
        : [...prev, teamId]
    );
  };

  const handleSave = () => {
    toast.success(`Updated team assignments for ${mentorName}`, {
      description: `${selectedTeams.length} teams assigned`,
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Assign Teams to {mentorName}
          </DialogTitle>
          <DialogDescription>
            Select teams to assign to this mentor. They will be able to review and provide feedback.
          </DialogDescription>
        </DialogHeader>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search teams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border/50"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-2">
          {filteredTeams.map((team) => {
            const isSelected = selectedTeams.includes(team.id);
            return (
              <div
                key={team.id}
                onClick={() => toggleTeam(team.id)}
                className={cn(
                  'flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all',
                  isSelected
                    ? 'bg-primary/10 border border-primary/30'
                    : 'bg-secondary/30 border border-transparent hover:bg-secondary/50'
                )}
              >
                <Checkbox
                  checked={isSelected}
                  onCheckedChange={() => toggleTeam(team.id)}
                  className="pointer-events-none"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{team.name}</h4>
                    <StatusBadge status={team.status} />
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1">{team.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{team.members.length} members</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">Current: {team.mentor}</span>
                  </div>
                </div>
                <ProgressRing progress={team.progress} size={50} strokeWidth={5} />
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-border/50">
          <p className="text-sm text-muted-foreground mb-4">
            {selectedTeams.length} team{selectedTeams.length !== 1 ? 's' : ''} selected
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="gap-2">
              <Users className="w-4 h-4" />
              Save Assignments
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
};
