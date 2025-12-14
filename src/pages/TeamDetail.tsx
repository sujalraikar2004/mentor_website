import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { ProgressRing } from '@/components/common/ProgressRing';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SubmissionCard } from '@/components/common/SubmissionCard';
import { ActivityFeed } from '@/components/common/ActivityFeed';
import { ReviewModal } from '@/components/modals/ReviewModal';
import { ScoringModal } from '@/components/modals/ScoringModal';
import { SubmissionDetailModal } from '@/components/modals/SubmissionDetailModal';
import { mockTeams, mockSubmissions, mockTasks, mockDailyLogs, mockActivities, Submission } from '@/data/mockData';
import { 
  ArrowLeft, 
  Mail, 
  Video, 
  MessageSquare, 
  Star,
  Clock,
  CheckSquare,
  AlertTriangle,
  Smile,
  Meh,
  Frown,
  ThumbsUp,
  Send,
  FileText,
  Trophy,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const TeamDetail: React.FC = () => {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [feedback, setFeedback] = useState('');
  
  // Modal states
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [scoringModalOpen, setScoringModalOpen] = useState(false);

  const team = mockTeams.find(t => t.id === teamId);
  const teamSubmissions = mockSubmissions.filter(s => s.teamId === teamId);
  const teamTasks = mockTasks[teamId || ''] || [];
  const teamLogs = mockDailyLogs[teamId || ''] || [];
  const teamActivities = mockActivities.filter(a => a.teamId === teamId);

  if (!team) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <h2 className="text-xl font-semibold text-foreground mb-2">Team not found</h2>
        <p className="text-muted-foreground mb-4">The team you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/teams')}>Back to Teams</Button>
      </div>
    );
  }

  const tasksByStatus = teamTasks.reduce((acc, task) => {
    acc[task.status] = acc[task.status] || [];
    acc[task.status].push(task);
    return acc;
  }, {} as Record<string, typeof teamTasks>);

  const moodIcons = {
    great: { icon: Smile, color: 'text-spark-success' },
    good: { icon: Smile, color: 'text-spark-cyan' },
    okay: { icon: Meh, color: 'text-yellow-400' },
    struggling: { icon: Frown, color: 'text-destructive' },
  };

  const handleSendFeedback = () => {
    if (feedback.trim()) {
      toast.success('Feedback sent!', {
        description: 'The team will be notified.',
      });
      setFeedback('');
    }
  };

  const handleRequestReview = () => {
    navigate(`/teams/${teamId}/live-review`);
  };

  const handleOpenSubmission = (submission: Submission) => {
    setSelectedSubmission(submission);
    setDetailModalOpen(true);
  };

  const handleOpenReview = () => {
    setDetailModalOpen(false);
    setReviewModalOpen(true);
  };

  const handleReviewSubmit = (decision: 'approved' | 'rejected' | 'needs-revision', feedback: string, score?: number) => {
    toast.success(`Submission ${decision}`, {
      description: 'The team has been notified.',
    });
  };

  const handleScoreSubmit = (scores: Record<string, number>, notes: string) => {
    toast.success('Score submitted!');
  };

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/teams')}
          className="mt-1"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        
        <div className="flex-1">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-foreground">{team.name}</h1>
                <StatusBadge status={team.status} />
              </div>
              <p className="text-muted-foreground max-w-2xl">{team.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {team.tags.map(tag => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <ProgressRing progress={team.progress} size={100} strokeWidth={10} />
              <div className="space-y-2">
                <Button onClick={handleRequestReview} className="w-full gap-2 bg-gradient-to-r from-spark-magenta via-spark-purple to-spark-cyan text-white">
                  <Video className="w-4 h-4" />
                  Live Review
                </Button>
                <Button variant="outline" className="w-full gap-2" onClick={() => setScoringModalOpen(true)}>
                  <Trophy className="w-4 h-4" />
                  Score Team
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members & Mentor */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card className="lg:col-span-3 bg-card/80 border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {team.members.map(member => (
                <div key={member.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="ml-2">
                    <Mail className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/80 border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Assigned Mentor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border-2 border-primary/30">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Emily" />
                <AvatarFallback>EW</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{team.mentor}</p>
                <p className="text-xs text-muted-foreground">Primary Mentor</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="bg-secondary/50 p-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="board">Board Snapshot</TabsTrigger>
          <TabsTrigger value="submissions">Submissions ({teamSubmissions.length})</TabsTrigger>
          <TabsTrigger value="logs">Daily Logs</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quick Stats */}
            <Card className="bg-card/80 border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex items-center gap-2">
                    <CheckSquare className="w-5 h-5 text-spark-success" />
                    <span className="text-sm text-foreground">Tasks Completed</span>
                  </div>
                  <span className="font-bold text-foreground">{team.tasksCompleted}/{team.totalTasks}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-spark-cyan" />
                    <span className="text-sm text-foreground">Submissions</span>
                  </div>
                  <span className="font-bold text-foreground">{team.submissionCount}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-spark-warning" />
                    <span className="text-sm text-foreground">Last Update</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {new Date(team.lastUpdate).toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Submissions Preview */}
            <Card className="bg-card/80 border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Recent Submissions</CardTitle>
              </CardHeader>
              <CardContent>
                {teamSubmissions.length > 0 ? (
                  <div className="space-y-3">
                    {teamSubmissions.slice(0, 3).map(sub => (
                      <div 
                        key={sub.id} 
                        className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors"
                        onClick={() => handleOpenSubmission(sub)}
                      >
                        <FileText className="w-5 h-5 text-primary" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{sub.title}</p>
                          <p className="text-xs text-muted-foreground">{sub.submittedBy}</p>
                        </div>
                        <StatusBadge status={sub.status} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">No submissions yet</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Send Feedback */}
          <Card className="bg-card/80 border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                Send Feedback
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Textarea
                  placeholder="Write feedback, suggestions, or encouragement for the team..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="min-h-[100px] bg-secondary/30 border-border/50"
                />
                <div className="flex justify-end">
                  <Button onClick={handleSendFeedback} className="gap-2" disabled={!feedback.trim()}>
                    <Send className="w-4 h-4" />
                    Send Feedback
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Board Snapshot Tab */}
        <TabsContent value="board" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['todo', 'in-progress', 'review', 'done'].map(status => {
              const tasks = tasksByStatus[status] || [];
              const statusLabels = {
                'todo': 'To Do',
                'in-progress': 'In Progress',
                'review': 'In Review',
                'done': 'Done'
              };
              const statusColors = {
                'todo': 'border-muted',
                'in-progress': 'border-spark-cyan',
                'review': 'border-spark-purple',
                'done': 'border-spark-success'
              };

              return (
                <div key={status} className={cn('rounded-xl bg-card/50 border-t-4 p-4', statusColors[status as keyof typeof statusColors])}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-sm text-foreground">{statusLabels[status as keyof typeof statusLabels]}</h3>
                    <Badge variant="secondary" className="text-xs">{tasks.length}</Badge>
                  </div>
                  <div className="space-y-3">
                    {tasks.map(task => (
                      <div key={task.id} className="p-3 rounded-lg bg-secondary/50 hover:bg-secondary/80 transition-colors cursor-pointer">
                        <p className="text-sm font-medium text-foreground mb-1">{task.title}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{task.description}</p>
                        <div className="flex items-center justify-between">
                          {task.assignee && (
                            <span className="text-xs text-muted-foreground">{task.assignee}</span>
                          )}
                          <span className={cn(
                            'text-[10px] font-medium px-2 py-0.5 rounded-full',
                            task.priority === 'high' && 'bg-destructive/20 text-destructive',
                            task.priority === 'medium' && 'bg-spark-warning/20 text-spark-warning',
                            task.priority === 'low' && 'bg-muted text-muted-foreground'
                          )}>
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    ))}
                    {tasks.length === 0 && (
                      <p className="text-xs text-muted-foreground text-center py-4">No tasks</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* Submissions Tab */}
        <TabsContent value="submissions">
          {teamSubmissions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {teamSubmissions.map(submission => (
                <SubmissionCard
                  key={submission.id}
                  submission={submission}
                  onReview={() => handleOpenSubmission(submission)}
                  onDownload={() => toast.info('Downloading...')}
                />
              ))}
            </div>
          ) : (
            <Card className="bg-card/80 border-border/50">
              <CardContent className="py-16 text-center">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No submissions yet</h3>
                <p className="text-muted-foreground">Encourage teams to upload their prototype.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Daily Logs Tab */}
        <TabsContent value="logs" className="space-y-4">
          {teamLogs.length > 0 ? (
            teamLogs.map(log => {
              const MoodIcon = moodIcons[log.mood].icon;
              return (
                <Card key={log.id} className="bg-card/80 border-border/50">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-base">{new Date(log.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</CardTitle>
                        <div className={cn('flex items-center gap-1', moodIcons[log.mood].color)}>
                          <MoodIcon className="w-4 h-4" />
                          <span className="text-xs capitalize">{log.mood}</span>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">by {log.author}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{log.content}</p>
                    
                    {log.achievements.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-spark-success mb-2 flex items-center gap-2">
                          <ThumbsUp className="w-4 h-4" />
                          Achievements
                        </h4>
                        <ul className="space-y-1">
                          {log.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                              <CheckSquare className="w-3 h-3 text-spark-success" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {log.blockers.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-destructive mb-2 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          Blockers
                        </h4>
                        <ul className="space-y-1">
                          {log.blockers.map((blocker, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                              <AlertTriangle className="w-3 h-3 text-destructive" />
                              {blocker}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <Card className="bg-card/80 border-border/50">
              <CardContent className="py-16 text-center">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No daily logs yet</h3>
                <p className="text-muted-foreground">Daily progress logs will appear here.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity">
          <Card className="bg-card/80 border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              {teamActivities.length > 0 ? (
                <ActivityFeed activities={teamActivities} maxItems={20} />
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">No activity recorded yet</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <SubmissionDetailModal
        submission={selectedSubmission}
        open={detailModalOpen}
        onClose={() => {
          setDetailModalOpen(false);
          setSelectedSubmission(null);
        }}
        onReview={handleOpenReview}
      />

      <ReviewModal
        submission={selectedSubmission}
        open={reviewModalOpen}
        onClose={() => {
          setReviewModalOpen(false);
          setSelectedSubmission(null);
        }}
        onSubmit={handleReviewSubmit}
      />

      <ScoringModal
        team={team}
        open={scoringModalOpen}
        onClose={() => setScoringModalOpen(false)}
        onSubmit={handleScoreSubmit}
      />
    </div>
  );
};

export default TeamDetail;
