import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockTeams, mockAnalyticsData, Team } from '@/data/mockData';
import { ProgressRing } from '@/components/common/ProgressRing';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ScoringModal } from '@/components/modals/ScoringModal';
import { 
  Trophy, 
  Search, 
  Download, 
  Star,
  CheckCircle,
  Clock,
  Filter,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface TeamScore {
  teamId: string;
  scores: Record<string, number>;
  totalScore: number;
  status: 'pending' | 'scored' | 'finalized';
  scoredBy?: string;
  scoredAt?: string;
}

const Scoring: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [scoringModalOpen, setScoringModalOpen] = useState(false);
  
  // Mock scores data
  const [teamScores, setTeamScores] = useState<TeamScore[]>([
    { teamId: 'team-3', scores: { originality: 9, technical: 9, design: 10, impact: 9, presentation: 9 }, totalScore: 92, status: 'finalized', scoredBy: 'Dr. Emily Watson', scoredAt: '2024-01-15T11:30:00Z' },
    { teamId: 'team-1', scores: { originality: 8, technical: 8, design: 7, impact: 8, presentation: 8 }, totalScore: 78, status: 'scored', scoredBy: 'James Rodriguez', scoredAt: '2024-01-15T10:00:00Z' },
    { teamId: 'team-5', scores: {}, totalScore: 0, status: 'pending' },
    { teamId: 'team-6', scores: {}, totalScore: 0, status: 'pending' },
    { teamId: 'team-2', scores: {}, totalScore: 0, status: 'pending' },
    { teamId: 'team-4', scores: {}, totalScore: 0, status: 'pending' },
  ]);

  const getTeamById = (id: string) => mockTeams.find(t => t.id === id);

  const filteredTeams = teamScores.filter(ts => {
    const team = getTeamById(ts.teamId);
    if (!team) return false;
    
    const matchesSearch = team.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ts.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  }).sort((a, b) => b.totalScore - a.totalScore);

  const handleOpenScoring = (team: Team) => {
    setSelectedTeam(team);
    setScoringModalOpen(true);
  };

  const handleScoreSubmit = (scores: Record<string, number>, notes: string) => {
    if (!selectedTeam) return;
    
    const totalScore = Math.round(
      Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length * 10
    );

    setTeamScores(prev => prev.map(ts => 
      ts.teamId === selectedTeam.id 
        ? { ...ts, scores, totalScore, status: 'scored' as const, scoredBy: 'You', scoredAt: new Date().toISOString() }
        : ts
    ));
  };

  const handleExport = () => {
    toast.success('Exporting scores...', {
      description: 'Your CSV file will be ready shortly.',
    });
  };

  const handleFinalize = (teamId: string) => {
    setTeamScores(prev => prev.map(ts => 
      ts.teamId === teamId ? { ...ts, status: 'finalized' as const } : ts
    ));
    toast.success('Score finalized!');
  };

  const statusConfig = {
    pending: { label: 'Pending', color: 'bg-yellow-500/20 text-yellow-400' },
    scored: { label: 'Scored', color: 'bg-blue-500/20 text-blue-400' },
    finalized: { label: 'Finalized', color: 'bg-spark-success/20 text-spark-success' },
  };

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            Scoring & Judging
          </h2>
          <p className="text-sm text-muted-foreground">Score teams and finalize rankings</p>
        </div>
        <Button onClick={handleExport} variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export Results (CSV)
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-card/80 border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {teamScores.filter(ts => ts.status === 'pending').length}
                </p>
                <p className="text-xs text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/80 border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Star className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {teamScores.filter(ts => ts.status === 'scored').length}
                </p>
                <p className="text-xs text-muted-foreground">Scored</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/80 border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-spark-success/20 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-spark-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {teamScores.filter(ts => ts.status === 'finalized').length}
                </p>
                <p className="text-xs text-muted-foreground">Finalized</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search teams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border/50"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px] bg-secondary/50 border-border/50">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="scored">Scored</SelectItem>
            <SelectItem value="finalized">Finalized</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Teams List */}
      <Card className="bg-card/80 border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Team Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredTeams.map((teamScore, index) => {
              const team = getTeamById(teamScore.teamId);
              if (!team) return null;
              
              const rank = index + 1;
              const config = statusConfig[teamScore.status];
              
              return (
                <div
                  key={teamScore.teamId}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {/* Rank */}
                    <div className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm',
                      rank === 1 && teamScore.status !== 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      rank === 2 && teamScore.status !== 'pending' ? 'bg-gray-400/20 text-gray-400' :
                      rank === 3 && teamScore.status !== 'pending' ? 'bg-orange-500/20 text-orange-400' :
                      'bg-muted text-muted-foreground'
                    )}>
                      {teamScore.status === 'pending' ? '-' : rank}
                    </div>
                    
                    {/* Team Info */}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-foreground">{team.name}</h4>
                        <StatusBadge status={team.status} />
                        <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', config.color)}>
                          {config.label}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">{team.description}</p>
                      {teamScore.scoredBy && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Scored by {teamScore.scoredBy}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Score */}
                    {teamScore.status !== 'pending' && (
                      <ProgressRing progress={teamScore.totalScore} size={60} strokeWidth={6} />
                    )}

                    {/* Actions */}
                    <div className="flex gap-2">
                      {teamScore.status === 'pending' && (
                        <Button onClick={() => handleOpenScoring(team)} className="gap-2">
                          <Star className="w-4 h-4" />
                          Score
                        </Button>
                      )}
                      {teamScore.status === 'scored' && (
                        <>
                          <Button variant="outline" onClick={() => handleOpenScoring(team)}>
                            Edit
                          </Button>
                          <Button onClick={() => handleFinalize(team.id)} className="gap-2 bg-spark-success hover:bg-spark-success/90">
                            <CheckCircle className="w-4 h-4" />
                            Finalize
                          </Button>
                        </>
                      )}
                      {teamScore.status === 'finalized' && (
                        <Button variant="outline" disabled>
                          <CheckCircle className="w-4 h-4 mr-2 text-spark-success" />
                          Finalized
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Scoring Modal */}
      <ScoringModal
        team={selectedTeam}
        open={scoringModalOpen}
        onClose={() => {
          setScoringModalOpen(false);
          setSelectedTeam(null);
        }}
        onSubmit={handleScoreSubmit}
      />
    </div>
  );
};

export default Scoring;
