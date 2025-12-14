import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TeamAssignModal } from '@/components/modals/TeamAssignModal';
import { mockTeams } from '@/data/mockData';
import { 
  Search, 
  Plus, 
  Mail, 
  MoreVertical,
  Users,
  Shield,
  Edit,
  Trash2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

interface Mentor {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'mentor' | 'reviewer';
  assignedTeams: string[];
  status: 'active' | 'inactive';
}

const initialMentors: Mentor[] = [
  {
    id: 'm1',
    name: 'Dr. Emily Watson',
    email: 'emily@sparkhack.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    role: 'admin',
    assignedTeams: ['team-1', 'team-3', 'team-5'],
    status: 'active',
  },
  {
    id: 'm2',
    name: 'James Rodriguez',
    email: 'james@sparkhack.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    role: 'mentor',
    assignedTeams: ['team-2', 'team-4', 'team-6'],
    status: 'active',
  },
  {
    id: 'm3',
    name: 'Sarah Mitchell',
    email: 'sarah@sparkhack.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    role: 'reviewer',
    assignedTeams: [],
    status: 'active',
  },
  {
    id: 'm4',
    name: 'Michael Chen',
    email: 'michael@sparkhack.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    role: 'mentor',
    assignedTeams: [],
    status: 'inactive',
  },
];

const Mentors: React.FC = () => {
  const [mentors, setMentors] = useState<Mentor[]>(initialMentors);
  const [searchQuery, setSearchQuery] = useState('');
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [newMentor, setNewMentor] = useState({ name: '', email: '', role: 'mentor' as Mentor['role'] });

  const filteredMentors = mentors.filter(mentor =>
    mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mentor.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInvite = () => {
    if (!newMentor.name || !newMentor.email) {
      toast.error('Please fill in all fields');
      return;
    }
    
    const mentor: Mentor = {
      id: `m${Date.now()}`,
      name: newMentor.name,
      email: newMentor.email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newMentor.name.replace(' ', '')}`,
      role: newMentor.role,
      assignedTeams: [],
      status: 'active',
    };
    
    setMentors([...mentors, mentor]);
    setNewMentor({ name: '', email: '', role: 'mentor' });
    setInviteModalOpen(false);
    
    toast.success('Invitation sent!', {
      description: `${mentor.name} will receive an email invitation.`,
    });
  };

  const handleOpenAssign = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setAssignModalOpen(true);
  };

  const handleRemoveMentor = (id: string) => {
    setMentors(mentors.filter(m => m.id !== id));
    toast.success('Mentor removed');
  };

  const handleToggleStatus = (id: string) => {
    setMentors(mentors.map(m => 
      m.id === id ? { ...m, status: m.status === 'active' ? 'inactive' : 'active' } : m
    ));
    toast.success('Status updated');
  };

  const roleColors = {
    admin: 'bg-primary/20 text-primary border-primary/30',
    mentor: 'bg-spark-cyan/20 text-spark-cyan border-spark-cyan/30',
    reviewer: 'bg-spark-magenta/20 text-spark-magenta border-spark-magenta/30',
  };

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Mentor Management</h2>
          <p className="text-sm text-muted-foreground">Invite and manage mentors, assign teams</p>
        </div>
        <Button onClick={() => setInviteModalOpen(true)} className="gap-2 bg-gradient-to-r from-spark-magenta via-spark-purple to-spark-cyan text-white">
          <Plus className="w-4 h-4" />
          Invite Mentor
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-card/80 border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{mentors.length}</p>
                <p className="text-xs text-muted-foreground">Total Mentors</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/80 border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-spark-success/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-spark-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{mentors.filter(m => m.status === 'active').length}</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/80 border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-spark-cyan/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-spark-cyan" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{mockTeams.length}</p>
                <p className="text-xs text-muted-foreground">Teams Assigned</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search mentors..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-secondary/50 border-border/50"
        />
      </div>

      {/* Mentors List */}
      <Card className="bg-card/80 border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">All Mentors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredMentors.map((mentor) => (
              <div
                key={mentor.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarImage src={mentor.avatar} alt={mentor.name} />
                    <AvatarFallback>{mentor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">{mentor.name}</p>
                      <Badge variant="outline" className={roleColors[mentor.role]}>
                        {mentor.role}
                      </Badge>
                      {mentor.status === 'inactive' && (
                        <Badge variant="outline" className="bg-muted text-muted-foreground">
                          Inactive
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{mentor.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{mentor.assignedTeams.length}</p>
                    <p className="text-xs text-muted-foreground">Teams Assigned</p>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2">
                        <Mail className="w-4 h-4" />
                        Send Message
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2" onClick={() => handleOpenAssign(mentor)}>
                        <Users className="w-4 h-4" />
                        Assign Teams
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2" onClick={() => handleToggleStatus(mentor.id)}>
                        <Edit className="w-4 h-4" />
                        {mentor.status === 'active' ? 'Deactivate' : 'Activate'}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 text-destructive" onClick={() => handleRemoveMentor(mentor.id)}>
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Invite Modal */}
      <Dialog open={inviteModalOpen} onOpenChange={setInviteModalOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>Invite New Mentor</DialogTitle>
            <DialogDescription>
              Send an invitation to join the hackathon as a mentor or reviewer.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={newMentor.name}
                onChange={(e) => setNewMentor({ ...newMentor, name: e.target.value })}
                className="bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={newMentor.email}
                onChange={(e) => setNewMentor({ ...newMentor, email: e.target.value })}
                className="bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={newMentor.role} onValueChange={(v) => setNewMentor({ ...newMentor, role: v as Mentor['role'] })}>
                <SelectTrigger className="bg-secondary/50 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mentor">Mentor</SelectItem>
                  <SelectItem value="reviewer">Reviewer</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInviteModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleInvite} className="gap-2">
              <Mail className="w-4 h-4" />
              Send Invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Team Assign Modal */}
      <TeamAssignModal
        open={assignModalOpen}
        onClose={() => {
          setAssignModalOpen(false);
          setSelectedMentor(null);
        }}
        mentorName={selectedMentor?.name || ''}
        currentTeams={selectedMentor?.assignedTeams || []}
      />
    </div>
  );
};

export default Mentors;
