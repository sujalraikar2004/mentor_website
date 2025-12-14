import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockTeams } from '@/data/mockData';
import { 
  ArrowLeft, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Monitor, 
  MessageSquare,
  Send,
  Users,
  Clock,
  Save,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const LiveReview: React.FC = () => {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [notes, setNotes] = useState('');
  const [chatMessages, setChatMessages] = useState<{ user: string; message: string; time: string }[]>([
    { user: 'System', message: 'Live review session started', time: new Date().toLocaleTimeString() },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const team = mockTeams.find(t => t.id === teamId);

  if (!team) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <h2 className="text-xl font-semibold text-foreground mb-2">Team not found</h2>
        <Button onClick={() => navigate('/teams')}>Back to Teams</Button>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages([
        ...chatMessages,
        { user: 'You', message: newMessage, time: new Date().toLocaleTimeString() },
      ]);
      setNewMessage('');
    }
  };

  const handleSaveNotes = () => {
    toast.success('Notes saved!', {
      description: 'Your review notes have been saved.',
    });
  };

  const handleEndSession = () => {
    toast.success('Session ended', {
      description: 'The live review session has been completed.',
    });
    navigate(`/teams/${teamId}`);
  };

  return (
    <div className="space-y-4 animate-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(`/teams/${teamId}`)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Video className="w-5 h-5 text-spark-success" />
              Live Review: {team.name}
            </h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-spark-success live-indicator" />
              <span>Session in progress</span>
              <Clock className="w-4 h-4 ml-2" />
              <span>00:15:32</span>
            </div>
          </div>
        </div>
        <Button variant="destructive" onClick={handleEndSession}>
          End Session
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Video Area */}
        <div className="lg:col-span-2 space-y-4">
          {/* Video Preview */}
          <Card className="bg-card/80 border-border/50">
            <CardContent className="p-0">
              <div className="relative aspect-video bg-gradient-to-br from-secondary to-muted rounded-lg overflow-hidden">
                {/* Placeholder for video stream */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Monitor className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Screen share or video will appear here</p>
                    <p className="text-xs text-muted-foreground mt-2">Connect via your preferred video tool</p>
                  </div>
                </div>

                {/* Team members overlay */}
                <div className="absolute bottom-4 left-4 flex -space-x-2">
                  {team.members.slice(0, 4).map((member) => (
                    <Avatar key={member.id} className="w-10 h-10 border-2 border-card">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                  ))}
                  {team.members.length > 4 && (
                    <div className="w-10 h-10 rounded-full border-2 border-card bg-muted flex items-center justify-center text-xs font-medium">
                      +{team.members.length - 4}
                    </div>
                  )}
                </div>

                {/* Controls */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                  <Button
                    variant={isVideoOn ? 'secondary' : 'destructive'}
                    size="icon"
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className="rounded-full"
                  >
                    {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                  </Button>
                  <Button
                    variant={isMicOn ? 'secondary' : 'destructive'}
                    size="icon"
                    onClick={() => setIsMicOn(!isMicOn)}
                    className="rounded-full"
                  >
                    {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                  </Button>
                  <Button
                    variant={isScreenSharing ? 'default' : 'secondary'}
                    size="icon"
                    onClick={() => setIsScreenSharing(!isScreenSharing)}
                    className={cn('rounded-full', isScreenSharing && 'bg-spark-success hover:bg-spark-success/90')}
                  >
                    <Monitor className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card className="bg-card/80 border-border/50">
            <CardHeader className="py-3">
              <CardTitle className="text-sm">Quick Access</CardTitle>
            </CardHeader>
            <CardContent className="py-0 pb-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Open Zoom
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Google Meet
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="w-4 h-4" />
                  GitHub Repo
                </Button>
                <Button variant="outline" size="sm" className="gap-2" onClick={() => navigate(`/teams/${teamId}`)}>
                  <Users className="w-4 h-4" />
                  Team Page
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="bg-card/80 border-border/50">
            <CardHeader className="py-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm">Session Notes</CardTitle>
              <Button size="sm" variant="ghost" onClick={handleSaveNotes} className="gap-1">
                <Save className="w-4 h-4" />
                Save
              </Button>
            </CardHeader>
            <CardContent className="py-0 pb-4">
              <Textarea
                placeholder="Take notes during the review session..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[150px] bg-secondary/30 border-border/50"
              />
            </CardContent>
          </Card>
        </div>

        {/* Chat Sidebar */}
        <Card className="bg-card/80 border-border/50 h-fit lg:sticky lg:top-4">
          <CardHeader className="py-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Session Chat
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3">
              {chatMessages.map((msg, index) => (
                <div key={index} className="text-sm">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={cn(
                      'font-medium',
                      msg.user === 'You' ? 'text-primary' : 'text-foreground'
                    )}>
                      {msg.user}
                    </span>
                    <span className="text-xs text-muted-foreground">{msg.time}</span>
                  </div>
                  <p className="text-muted-foreground">{msg.message}</p>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border/50">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 px-3 py-2 text-sm bg-secondary/50 border border-border/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <Button size="icon" onClick={handleSendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LiveReview;
