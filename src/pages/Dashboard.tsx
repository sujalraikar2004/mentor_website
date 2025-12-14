import React from 'react';
import { useNavigate } from 'react-router-dom';
import { KPICard } from '@/components/common/KPICard';
import { ActivityFeed } from '@/components/common/ActivityFeed';
import { TeamCard } from '@/components/common/TeamCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTeams, mockActivities, mockAnnouncements, mockKPIData, mockAnalyticsData } from '@/data/mockData';
import { 
  Users, 
  FileText, 
  ClipboardCheck, 
  TrendingUp, 
  Clock,
  Megaphone,
  ArrowRight,
  Trophy,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const topTeams = [...mockTeams].sort((a, b) => b.progress - a.progress).slice(0, 3);
  const recentAnnouncements = mockAnnouncements.filter(a => a.status === 'sent').slice(0, 2);

  return (
    <div className="space-y-6 animate-in">
      {/* Welcome Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1">Good morning! 👋</h2>
          <p className="text-muted-foreground">Here's what's happening with your hackathon today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-spark-success/10 border border-spark-success/20">
            <div className="w-2 h-2 rounded-full bg-spark-success live-indicator" />
            <span className="text-sm font-medium text-spark-success">Event Live</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-destructive/10 border border-destructive/20">
            <AlertCircle className="w-4 h-4 text-destructive" />
            <span className="text-sm font-medium text-destructive">2 Deadlines Today</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Active Teams"
          value={mockKPIData.activeTeams}
          subtitle={`of ${mockKPIData.totalTeams} registered`}
          icon={Users}
          trend={{ value: 12, isPositive: true }}
        />
        <KPICard
          title="Avg. Progress"
          value={`${mockKPIData.averageProgress}%`}
          subtitle="across all teams"
          icon={TrendingUp}
          trend={{ value: 8, isPositive: true }}
        />
        <KPICard
          title="Submissions"
          value={mockKPIData.totalSubmissions}
          subtitle={`${mockKPIData.pendingReviews} pending review`}
          icon={FileText}
          trend={{ value: 24, isPositive: true }}
        />
        <KPICard
          title="Tasks Completed"
          value={mockKPIData.completedTasks}
          subtitle={`of ${mockKPIData.totalTasks} total`}
          icon={ClipboardCheck}
          trend={{ value: 5, isPositive: true }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed - Takes 2 columns */}
        <Card className="lg:col-span-2 bg-card/80 backdrop-blur-xl border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
            <Button variant="ghost" size="sm" className="text-primary gap-1">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ActivityFeed activities={mockActivities} maxItems={6} />
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <Card className="bg-card/80 backdrop-blur-xl border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Leaderboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockAnalyticsData.leaderboard.slice(0, 5).map((item, index) => (
                <div
                  key={item.team}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/teams/team-${index + 1}`)}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                    index === 1 ? 'bg-gray-400/20 text-gray-400' :
                    index === 2 ? 'bg-orange-500/20 text-orange-400' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {item.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground truncate">{item.team}</p>
                    <p className="text-xs text-muted-foreground">{item.score}% complete</p>
                  </div>
                  {item.change !== 0 && (
                    <span className={`text-xs font-medium ${
                      item.change > 0 ? 'text-spark-success' : 'text-destructive'
                    }`}>
                      {item.change > 0 ? `↑${item.change}` : `↓${Math.abs(item.change)}`}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Chart & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Chart */}
        <Card className="lg:col-span-2 bg-card/80 backdrop-blur-xl border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">Tasks Completed Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockAnalyticsData.tasksCompletedByDay}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="date" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--foreground))',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorCount)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Announcements */}
        <Card className="bg-card/80 backdrop-blur-xl border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-primary" />
              Announcements
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate('/announcements')} className="text-primary gap-1">
              New
              <ArrowRight className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentAnnouncements.map((announcement) => (
              <div
                key={announcement.id}
                className="announcement-card cursor-pointer hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-medium text-sm text-foreground line-clamp-1">{announcement.title}</h4>
                  <span className={`px-2 py-0.5 text-[10px] font-medium rounded-full ${
                    announcement.priority === 'high' || announcement.priority === 'urgent'
                      ? 'bg-destructive/20 text-destructive'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {announcement.priority}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{announcement.content}</p>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>{new Date(announcement.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Top Teams */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Top Performing Teams</h3>
          <Button variant="ghost" onClick={() => navigate('/teams')} className="text-primary gap-1">
            View All Teams
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topTeams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-r from-primary/10 via-accent/5 to-spark-magenta/10 border-primary/20">
        <CardContent className="py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Need to take action?</h3>
              <p className="text-sm text-muted-foreground">Quick links to common mentor tasks</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => navigate('/submissions')} className="gap-2">
                <FileText className="w-4 h-4" />
                Review Submissions
              </Button>
              <Button variant="secondary" onClick={() => navigate('/announcements')} className="gap-2">
                <Megaphone className="w-4 h-4" />
                Send Announcement
              </Button>
              <Button 
                className="gap-2 bg-gradient-to-r from-spark-magenta via-spark-purple to-spark-cyan text-white hover:opacity-90"
                onClick={() => navigate('/analytics')}
              >
                <TrendingUp className="w-4 h-4" />
                View Analytics
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
