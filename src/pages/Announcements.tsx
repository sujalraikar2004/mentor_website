import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { StatusBadge } from '@/components/common/StatusBadge';
import { mockAnnouncements, Announcement } from '@/data/mockData';
import { 
  Megaphone, 
  Send, 
  Clock, 
  Users, 
  AlertTriangle,
  Calendar,
  Eye,
  Edit,
  Trash2,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Announcements: React.FC = () => {
  const [isComposing, setIsComposing] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [audience, setAudience] = useState<string>('all');
  const [priority, setPriority] = useState<string>('normal');
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');

  const handleSend = () => {
    if (!title.trim() || !content.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success(scheduleEnabled ? 'Announcement scheduled!' : 'Announcement sent!', {
      description: scheduleEnabled 
        ? `Will be sent on ${new Date(scheduleDate).toLocaleString()}`
        : 'All recipients have been notified.',
    });

    // Reset form
    setTitle('');
    setContent('');
    setAudience('all');
    setPriority('normal');
    setScheduleEnabled(false);
    setScheduleDate('');
    setIsComposing(false);
  };

  const handleDelete = (id: string) => {
    toast.success('Announcement deleted');
  };

  const priorityColors = {
    low: 'bg-muted text-muted-foreground',
    normal: 'bg-blue-500/20 text-blue-400',
    high: 'bg-orange-500/20 text-orange-400',
    urgent: 'bg-destructive/20 text-destructive',
  };

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Broadcast Center</h2>
          <p className="text-sm text-muted-foreground">Send announcements to teams and mentors</p>
        </div>
        <Button
          onClick={() => setIsComposing(!isComposing)}
          className="gap-2 bg-gradient-to-r from-spark-magenta via-spark-purple to-spark-cyan text-white"
        >
          {isComposing ? (
            <>Cancel</>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              New Announcement
            </>
          )}
        </Button>
      </div>

      {/* Composer */}
      {isComposing && (
        <Card className="bg-card/80 border-border/50 animate-in">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-primary" />
              Compose Announcement
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Content */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Hackathon Day 2: Submission Deadline at 6:00 PM"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="bg-secondary/50 border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Message *</Label>
                  <Textarea
                    id="content"
                    placeholder="Write your announcement message here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[200px] bg-secondary/50 border-border/50"
                  />
                </div>
              </div>

              {/* Right Column - Settings */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Audience</Label>
                  <Select value={audience} onValueChange={setAudience}>
                    <SelectTrigger className="bg-secondary/50 border-border/50">
                      <Users className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All (Teams & Mentors)</SelectItem>
                      <SelectItem value="teams">Teams Only</SelectItem>
                      <SelectItem value="mentors">Mentors Only</SelectItem>
                      <SelectItem value="selected">Selected Teams</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Priority</Label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger className="bg-secondary/50 border-border/50">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4 pt-4 border-t border-border/50">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Schedule for later</Label>
                      <p className="text-xs text-muted-foreground">Set a specific time to send</p>
                    </div>
                    <Switch
                      checked={scheduleEnabled}
                      onCheckedChange={setScheduleEnabled}
                    />
                  </div>

                  {scheduleEnabled && (
                    <div className="space-y-2">
                      <Label>Send Date & Time</Label>
                      <Input
                        type="datetime-local"
                        value={scheduleDate}
                        onChange={(e) => setScheduleDate(e.target.value)}
                        className="bg-secondary/50 border-border/50"
                      />
                    </div>
                  )}
                </div>

                {/* Preview Card */}
                <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
                  <p className="text-xs text-muted-foreground mb-2">Preview</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        'px-2 py-0.5 text-[10px] font-medium rounded-full',
                        priorityColors[priority as keyof typeof priorityColors]
                      )}>
                        {priority}
                      </span>
                      <span className="text-xs text-muted-foreground capitalize">{audience}</span>
                    </div>
                    <h4 className="font-medium text-sm text-foreground">{title || 'Announcement title'}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-3">{content || 'Message content...'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
              <Button variant="outline" onClick={() => setIsComposing(false)}>
                Cancel
              </Button>
              <Button variant="secondary" className="gap-2">
                <Eye className="w-4 h-4" />
                Preview
              </Button>
              <Button onClick={handleSend} className="gap-2">
                {scheduleEnabled ? (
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
            </div>
          </CardContent>
        </Card>
      )}

      {/* Announcements List */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground">Recent Announcements</h3>
        
        {mockAnnouncements.map((announcement, index) => (
          <Card 
            key={announcement.id} 
            className={cn(
              'bg-card/80 border-border/50 hover:border-primary/20 transition-colors animate-in',
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src={announcement.authorAvatar} />
                  <AvatarFallback>{announcement.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-foreground">{announcement.title}</h4>
                    <StatusBadge status={announcement.status} />
                    <span className={cn(
                      'px-2 py-0.5 text-[10px] font-medium rounded-full',
                      priorityColors[announcement.priority]
                    )}>
                      {announcement.priority}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3">{announcement.content}</p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>by {announcement.author}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {announcement.audience === 'all' ? 'Everyone' : announcement.audience}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {announcement.status === 'scheduled' && announcement.scheduledFor
                        ? `Scheduled for ${new Date(announcement.scheduledFor).toLocaleString()}`
                        : new Date(announcement.createdAt).toLocaleString()
                      }
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(announcement.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Announcements;
