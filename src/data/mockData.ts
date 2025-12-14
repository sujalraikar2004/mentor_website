// Mock data for SparkHack Mentor Dashboard

export interface Team {
  id: string;
  name: string;
  description: string;
  members: TeamMember[];
  progress: number;
  status: 'active' | 'inactive' | 'submitted' | 'reviewing';
  mentor: string;
  tags: string[];
  lastUpdate: string;
  createdAt: string;
  submissionCount: number;
  tasksCompleted: number;
  totalTasks: number;
}

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
  email: string;
}

export interface Submission {
  id: string;
  teamId: string;
  title: string;
  description: string;
  type: 'document' | 'image' | 'code' | 'video' | 'link';
  url: string;
  thumbnail?: string;
  status: 'pending' | 'approved' | 'rejected' | 'needs-revision';
  submittedAt: string;
  submittedBy: string;
  comments: Comment[];
  score?: number;
}

export interface Comment {
  id: string;
  author: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  type: 'feedback' | 'question' | 'approval' | 'rejection';
}

export interface Activity {
  id: string;
  type: 'submission' | 'comment' | 'task' | 'announcement' | 'login' | 'review';
  title: string;
  description: string;
  teamId?: string;
  teamName?: string;
  user: string;
  userAvatar: string;
  timestamp: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar: string;
  createdAt: string;
  scheduledFor?: string;
  status: 'draft' | 'scheduled' | 'sent';
  audience: 'all' | 'teams' | 'mentors' | 'selected';
  priority: 'low' | 'normal' | 'high' | 'urgent';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  assignee?: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
}

export interface DailyLog {
  id: string;
  date: string;
  content: string;
  blockers: string[];
  achievements: string[];
  mood: 'great' | 'good' | 'okay' | 'struggling';
  author: string;
}

// Mock Teams Data
export const mockTeams: Team[] = [
  {
    id: 'team-1',
    name: 'Neural Nexus',
    description: 'Building an AI-powered accessibility tool for visually impaired users',
    members: [
      { id: 'm1', name: 'Sarah Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', role: 'Team Lead', email: 'sarah@example.com' },
      { id: 'm2', name: 'Alex Kim', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', role: 'Developer', email: 'alex@example.com' },
      { id: 'm3', name: 'Jordan Lee', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan', role: 'Designer', email: 'jordan@example.com' },
    ],
    progress: 78,
    status: 'active',
    mentor: 'Dr. Emily Watson',
    tags: ['AI/ML', 'Accessibility', 'Mobile'],
    lastUpdate: '2024-01-15T10:30:00Z',
    createdAt: '2024-01-10T09:00:00Z',
    submissionCount: 5,
    tasksCompleted: 12,
    totalTasks: 15,
  },
  {
    id: 'team-2',
    name: 'EcoTrack',
    description: 'Carbon footprint tracking app with gamification elements',
    members: [
      { id: 'm4', name: 'Marcus Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus', role: 'Team Lead', email: 'marcus@example.com' },
      { id: 'm5', name: 'Priya Patel', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya', role: 'Developer', email: 'priya@example.com' },
    ],
    progress: 45,
    status: 'active',
    mentor: 'James Rodriguez',
    tags: ['Sustainability', 'Gamification', 'Web'],
    lastUpdate: '2024-01-15T08:15:00Z',
    createdAt: '2024-01-10T09:00:00Z',
    submissionCount: 3,
    tasksCompleted: 7,
    totalTasks: 16,
  },
  {
    id: 'team-3',
    name: 'MediConnect',
    description: 'Telemedicine platform connecting rural patients with specialists',
    members: [
      { id: 'm6', name: 'Emma Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma', role: 'Team Lead', email: 'emma@example.com' },
      { id: 'm7', name: 'David Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', role: 'Developer', email: 'david@example.com' },
      { id: 'm8', name: 'Lisa Zhang', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa', role: 'Developer', email: 'lisa@example.com' },
      { id: 'm9', name: 'Tom Miller', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom', role: 'Designer', email: 'tom@example.com' },
    ],
    progress: 92,
    status: 'submitted',
    mentor: 'Dr. Emily Watson',
    tags: ['Healthcare', 'Video', 'Platform'],
    lastUpdate: '2024-01-15T11:00:00Z',
    createdAt: '2024-01-10T09:00:00Z',
    submissionCount: 8,
    tasksCompleted: 14,
    totalTasks: 15,
  },
  {
    id: 'team-4',
    name: 'LearnFlow',
    description: 'Adaptive learning platform using spaced repetition',
    members: [
      { id: 'm10', name: 'Chris Taylor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chris', role: 'Team Lead', email: 'chris@example.com' },
      { id: 'm11', name: 'Mia Garcia', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mia', role: 'Developer', email: 'mia@example.com' },
    ],
    progress: 34,
    status: 'active',
    mentor: 'James Rodriguez',
    tags: ['EdTech', 'AI/ML', 'Web'],
    lastUpdate: '2024-01-14T16:45:00Z',
    createdAt: '2024-01-10T09:00:00Z',
    submissionCount: 2,
    tasksCompleted: 5,
    totalTasks: 14,
  },
  {
    id: 'team-5',
    name: 'SafeRoute',
    description: 'Personal safety app with real-time route risk assessment',
    members: [
      { id: 'm12', name: 'Rachel Green', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel', role: 'Team Lead', email: 'rachel@example.com' },
      { id: 'm13', name: 'Mike Ross', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike', role: 'Developer', email: 'mike@example.com' },
      { id: 'm14', name: 'Nina Patel', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nina', role: 'Designer', email: 'nina@example.com' },
    ],
    progress: 67,
    status: 'reviewing',
    mentor: 'Dr. Emily Watson',
    tags: ['Safety', 'Maps', 'Mobile'],
    lastUpdate: '2024-01-15T09:20:00Z',
    createdAt: '2024-01-10T09:00:00Z',
    submissionCount: 6,
    tasksCompleted: 10,
    totalTasks: 15,
  },
  {
    id: 'team-6',
    name: 'FoodShare',
    description: 'Platform to reduce food waste by connecting businesses with shelters',
    members: [
      { id: 'm15', name: 'Oliver Stone', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver', role: 'Team Lead', email: 'oliver@example.com' },
      { id: 'm16', name: 'Sophie Turner', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie', role: 'Developer', email: 'sophie@example.com' },
    ],
    progress: 56,
    status: 'active',
    mentor: 'James Rodriguez',
    tags: ['Social Impact', 'Platform', 'Web'],
    lastUpdate: '2024-01-15T07:30:00Z',
    createdAt: '2024-01-10T09:00:00Z',
    submissionCount: 4,
    tasksCompleted: 8,
    totalTasks: 14,
  },
];

// Mock Submissions Data
export const mockSubmissions: Submission[] = [
  {
    id: 'sub-1',
    teamId: 'team-1',
    title: 'UI Wireframes v2',
    description: 'Updated wireframes based on mentor feedback',
    type: 'image',
    url: '/submissions/wireframes.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400',
    status: 'approved',
    submittedAt: '2024-01-15T10:30:00Z',
    submittedBy: 'Jordan Lee',
    comments: [
      {
        id: 'c1',
        author: 'Dr. Emily Watson',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        content: 'Great improvement on the navigation flow! The accessibility features are well thought out.',
        createdAt: '2024-01-15T11:00:00Z',
        type: 'approval',
      },
    ],
    score: 9,
  },
  {
    id: 'sub-2',
    teamId: 'team-1',
    title: 'Backend API Documentation',
    description: 'Complete API documentation with endpoints and examples',
    type: 'document',
    url: '/submissions/api-docs.pdf',
    status: 'pending',
    submittedAt: '2024-01-15T09:00:00Z',
    submittedBy: 'Alex Kim',
    comments: [],
  },
  {
    id: 'sub-3',
    teamId: 'team-3',
    title: 'Video Demo - Prototype',
    description: 'Complete walkthrough of the MVP features',
    type: 'video',
    url: 'https://youtube.com/watch?v=demo123',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
    status: 'approved',
    submittedAt: '2024-01-15T11:00:00Z',
    submittedBy: 'Emma Wilson',
    comments: [
      {
        id: 'c2',
        author: 'Dr. Emily Watson',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        content: 'Excellent presentation! The video calling feature looks polished.',
        createdAt: '2024-01-15T11:30:00Z',
        type: 'approval',
      },
    ],
    score: 10,
  },
  {
    id: 'sub-4',
    teamId: 'team-2',
    title: 'Source Code - Sprint 1',
    description: 'GitHub repository with initial codebase',
    type: 'code',
    url: 'https://github.com/ecotrack/app',
    status: 'needs-revision',
    submittedAt: '2024-01-14T16:00:00Z',
    submittedBy: 'Marcus Johnson',
    comments: [
      {
        id: 'c3',
        author: 'James Rodriguez',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
        content: 'Please add unit tests for the carbon calculation module before approval.',
        createdAt: '2024-01-14T17:00:00Z',
        type: 'rejection',
      },
    ],
  },
  {
    id: 'sub-5',
    teamId: 'team-5',
    title: 'Risk Assessment Algorithm',
    description: 'Documentation of the safety scoring algorithm',
    type: 'document',
    url: '/submissions/algorithm.pdf',
    status: 'pending',
    submittedAt: '2024-01-15T09:20:00Z',
    submittedBy: 'Mike Ross',
    comments: [],
  },
];

// Mock Activities
export const mockActivities: Activity[] = [
  {
    id: 'act-1',
    type: 'submission',
    title: 'New Submission',
    description: 'UI Wireframes v2 submitted for review',
    teamId: 'team-1',
    teamName: 'Neural Nexus',
    user: 'Jordan Lee',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
    timestamp: '2024-01-15T10:30:00Z',
  },
  {
    id: 'act-2',
    type: 'comment',
    title: 'Feedback Given',
    description: 'Approved wireframes with positive feedback',
    teamId: 'team-1',
    teamName: 'Neural Nexus',
    user: 'Dr. Emily Watson',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    timestamp: '2024-01-15T11:00:00Z',
  },
  {
    id: 'act-3',
    type: 'submission',
    title: 'Video Demo Submitted',
    description: 'Complete prototype walkthrough video',
    teamId: 'team-3',
    teamName: 'MediConnect',
    user: 'Emma Wilson',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    timestamp: '2024-01-15T11:00:00Z',
  },
  {
    id: 'act-4',
    type: 'task',
    title: 'Task Completed',
    description: 'Backend API integration finished',
    teamId: 'team-5',
    teamName: 'SafeRoute',
    user: 'Mike Ross',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    timestamp: '2024-01-15T09:45:00Z',
  },
  {
    id: 'act-5',
    type: 'review',
    title: 'Review Requested',
    description: 'Source code needs revision - missing tests',
    teamId: 'team-2',
    teamName: 'EcoTrack',
    user: 'James Rodriguez',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    timestamp: '2024-01-14T17:00:00Z',
  },
  {
    id: 'act-6',
    type: 'announcement',
    title: 'Announcement Sent',
    description: 'Submission deadline reminder sent to all teams',
    user: 'Dr. Emily Watson',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    timestamp: '2024-01-15T08:00:00Z',
  },
  {
    id: 'act-7',
    type: 'login',
    title: 'Mentor Logged In',
    description: 'Started reviewing team submissions',
    user: 'James Rodriguez',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    timestamp: '2024-01-15T07:30:00Z',
  },
];

// Mock Announcements
export const mockAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Hackathon Day 2: Submission Deadline at 6:00 PM',
    content: 'Reminder: All prototype submissions must be uploaded by 6:00 PM today. Please ensure your video demos are under 3 minutes and clearly showcase your MVP features. Good luck to all teams!',
    author: 'Dr. Emily Watson',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    createdAt: '2024-01-15T08:00:00Z',
    status: 'sent',
    audience: 'all',
    priority: 'high',
  },
  {
    id: 'ann-2',
    title: 'Mentor Office Hours Extended',
    content: 'Due to popular demand, we\'re extending mentor office hours until 10 PM tonight. Use the "Request Review" button to schedule a session.',
    author: 'James Rodriguez',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    createdAt: '2024-01-15T06:00:00Z',
    status: 'sent',
    audience: 'teams',
    priority: 'normal',
  },
  {
    id: 'ann-3',
    title: 'Final Presentation Schedule',
    content: 'The final presentation schedule will be released tomorrow at 9 AM. Each team will have 5 minutes for presentation and 3 minutes for Q&A.',
    author: 'Dr. Emily Watson',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    createdAt: '2024-01-16T09:00:00Z',
    scheduledFor: '2024-01-16T09:00:00Z',
    status: 'scheduled',
    audience: 'all',
    priority: 'normal',
  },
];

// Mock Tasks for Team Board
export const mockTasks: Record<string, Task[]> = {
  'team-1': [
    { id: 't1', title: 'Design user research survey', description: 'Create survey for accessibility needs', status: 'done', assignee: 'Jordan Lee', priority: 'high' },
    { id: 't2', title: 'Implement voice navigation', description: 'Add voice command feature', status: 'done', assignee: 'Alex Kim', priority: 'high' },
    { id: 't3', title: 'Create API documentation', description: 'Document all endpoints', status: 'in-progress', assignee: 'Alex Kim', priority: 'medium' },
    { id: 't4', title: 'User testing session', description: 'Conduct testing with 5 users', status: 'todo', assignee: 'Sarah Chen', priority: 'high', dueDate: '2024-01-16' },
    { id: 't5', title: 'Polish UI animations', description: 'Add micro-interactions', status: 'review', assignee: 'Jordan Lee', priority: 'low' },
  ],
  'team-3': [
    { id: 't6', title: 'Video call integration', description: 'Integrate WebRTC', status: 'done', assignee: 'David Brown', priority: 'high' },
    { id: 't7', title: 'Patient dashboard', description: 'Build patient portal', status: 'done', assignee: 'Lisa Zhang', priority: 'high' },
    { id: 't8', title: 'Doctor scheduling', description: 'Calendar booking system', status: 'done', assignee: 'Emma Wilson', priority: 'medium' },
    { id: 't9', title: 'Final video demo', description: 'Record presentation', status: 'done', assignee: 'Tom Miller', priority: 'high' },
  ],
};

// Mock Daily Logs
export const mockDailyLogs: Record<string, DailyLog[]> = {
  'team-1': [
    {
      id: 'log-1',
      date: '2024-01-15',
      content: 'Made significant progress on voice navigation. The TTS engine is now working smoothly. Starting user testing preparation.',
      blockers: ['Need more test users with visual impairments'],
      achievements: ['Voice navigation MVP complete', 'UI animations polished'],
      mood: 'great',
      author: 'Sarah Chen',
    },
    {
      id: 'log-2',
      date: '2024-01-14',
      content: 'Worked on integrating the AI model for object recognition. Some latency issues on mobile devices.',
      blockers: ['Mobile performance optimization needed'],
      achievements: ['AI model integrated', 'API documentation started'],
      mood: 'good',
      author: 'Alex Kim',
    },
  ],
  'team-3': [
    {
      id: 'log-3',
      date: '2024-01-15',
      content: 'Final demo video completed! The team is exhausted but proud. Ready for presentation.',
      blockers: [],
      achievements: ['Demo video recorded', 'All features working', 'Submission complete'],
      mood: 'great',
      author: 'Emma Wilson',
    },
  ],
};

// Analytics Data
export const mockAnalyticsData = {
  tasksCompletedByDay: [
    { date: 'Jan 10', count: 8 },
    { date: 'Jan 11', count: 15 },
    { date: 'Jan 12', count: 22 },
    { date: 'Jan 13', count: 18 },
    { date: 'Jan 14', count: 25 },
    { date: 'Jan 15', count: 12 },
  ],
  progressByTeam: [
    { team: 'Neural Nexus', progress: 78 },
    { team: 'EcoTrack', progress: 45 },
    { team: 'MediConnect', progress: 92 },
    { team: 'LearnFlow', progress: 34 },
    { team: 'SafeRoute', progress: 67 },
    { team: 'FoodShare', progress: 56 },
  ],
  submissionsByType: [
    { type: 'Documents', count: 12 },
    { type: 'Code', count: 8 },
    { type: 'Images', count: 15 },
    { type: 'Videos', count: 5 },
    { type: 'Links', count: 7 },
  ],
  engagementByHour: [
    { hour: '6AM', active: 2 },
    { hour: '8AM', active: 8 },
    { hour: '10AM', active: 15 },
    { hour: '12PM', active: 12 },
    { hour: '2PM', active: 18 },
    { hour: '4PM', active: 22 },
    { hour: '6PM', active: 25 },
    { hour: '8PM', active: 20 },
    { hour: '10PM', active: 14 },
  ],
  leaderboard: [
    { rank: 1, team: 'MediConnect', score: 92, change: 0 },
    { rank: 2, team: 'Neural Nexus', score: 78, change: 2 },
    { rank: 3, team: 'SafeRoute', score: 67, change: -1 },
    { rank: 4, team: 'FoodShare', score: 56, change: 1 },
    { rank: 5, team: 'EcoTrack', score: 45, change: -2 },
    { rank: 6, team: 'LearnFlow', score: 34, change: 0 },
  ],
};

// KPI Data
export const mockKPIData = {
  totalTeams: 6,
  activeTeams: 5,
  averageProgress: 62,
  totalSubmissions: 28,
  pendingReviews: 7,
  activeMentors: 2,
  upcomingDeadlines: 2,
  completedTasks: 56,
  totalTasks: 89,
};
