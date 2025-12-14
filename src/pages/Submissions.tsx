import React, { useState, useMemo } from 'react';
import { SubmissionCard } from '@/components/common/SubmissionCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockSubmissions, mockTeams, Submission } from '@/data/mockData';
import { ReviewModal } from '@/components/modals/ReviewModal';
import { SubmissionDetailModal } from '@/components/modals/SubmissionDetailModal';
import { Search, Filter, FileText, Image, Code, Video, Link as LinkIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const Submissions: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [teamFilter, setTeamFilter] = useState<string>('all');
  
  // Modal states
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const typeIcons: Record<Submission['type'], React.ElementType> = {
    document: FileText,
    image: Image,
    code: Code,
    video: Video,
    link: LinkIcon,
  };

  const filteredSubmissions = useMemo(() => {
    let submissions = [...mockSubmissions];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      submissions = submissions.filter(s =>
        s.title.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.submittedBy.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== 'all') {
      submissions = submissions.filter(s => s.status === statusFilter);
    }

    if (typeFilter !== 'all') {
      submissions = submissions.filter(s => s.type === typeFilter);
    }

    if (teamFilter !== 'all') {
      submissions = submissions.filter(s => s.teamId === teamFilter);
    }

    return submissions.sort((a, b) => 
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  }, [searchQuery, statusFilter, typeFilter, teamFilter]);

  const statusCounts = useMemo(() => {
    return mockSubmissions.reduce((acc, sub) => {
      acc[sub.status] = (acc[sub.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, []);

  const handleOpenDetail = (submission: Submission) => {
    setSelectedSubmission(submission);
    setDetailModalOpen(true);
  };

  const handleOpenReview = (submission?: Submission) => {
    if (submission) {
      setSelectedSubmission(submission);
    }
    setDetailModalOpen(false);
    setReviewModalOpen(true);
  };

  const handleReviewSubmit = (decision: 'approved' | 'rejected' | 'needs-revision', feedback: string, score?: number) => {
    const messages = {
      approved: `Submission approved${score ? ` with score ${score}/10` : ''}`,
      rejected: 'Submission rejected',
      'needs-revision': 'Revision requested',
    };
    toast.success(messages[decision], {
      description: 'The team has been notified.',
    });
  };

  const handleDownload = (submission: Submission) => {
    toast.success(`Downloading "${submission.title}"...`);
  };

  return (
    <div className="space-y-6 animate-in">
      {/* Stats Bar */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card/80 border border-border/50">
          <FileText className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">{mockSubmissions.length}</span>
          <span className="text-sm text-muted-foreground">Total Submissions</span>
        </div>
        
        <Tabs value={statusFilter} onValueChange={setStatusFilter}>
          <TabsList className="bg-secondary/50">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending" className="gap-1">
              Pending
              <span className="text-xs bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded-full">
                {statusCounts.pending || 0}
              </span>
            </TabsTrigger>
            <TabsTrigger value="approved" className="gap-1">
              Approved
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full">
                {statusCounts.approved || 0}
              </span>
            </TabsTrigger>
            <TabsTrigger value="needs-revision" className="gap-1">
              Needs Revision
              <span className="text-xs bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded-full">
                {statusCounts['needs-revision'] || 0}
              </span>
            </TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search submissions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 bg-secondary/50 border-border/50"
          />
        </div>

        <div className="flex gap-3">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[150px] bg-secondary/50 border-border/50">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="document">Documents</SelectItem>
              <SelectItem value="image">Images</SelectItem>
              <SelectItem value="code">Code</SelectItem>
              <SelectItem value="video">Videos</SelectItem>
              <SelectItem value="link">Links</SelectItem>
            </SelectContent>
          </Select>

          <Select value={teamFilter} onValueChange={setTeamFilter}>
            <SelectTrigger className="w-[180px] bg-secondary/50 border-border/50">
              <SelectValue placeholder="Team" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Teams</SelectItem>
              {mockTeams.map(team => (
                <SelectItem key={team.id} value={team.id}>{team.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Type Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {(['document', 'image', 'code', 'video', 'link'] as const).map(type => {
          const Icon = typeIcons[type];
          const count = mockSubmissions.filter(s => s.type === type).length;
          return (
            <button
              key={type}
              onClick={() => setTypeFilter(type === typeFilter ? 'all' : type)}
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                type === typeFilter
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'bg-secondary/50 text-muted-foreground hover:bg-secondary/80'
              )}
            >
              <Icon className="w-4 h-4" />
              <span className="capitalize">{type}s</span>
              <span className="text-xs opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Results */}
      {filteredSubmissions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No submissions found</h3>
          <p className="text-muted-foreground max-w-md">
            Try adjusting your search or filter criteria.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
              setTypeFilter('all');
              setTeamFilter('all');
            }}
            className="mt-4"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            Showing {filteredSubmissions.length} of {mockSubmissions.length} submissions
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSubmissions.map((submission, index) => (
              <div
                key={submission.id}
                className="animate-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <SubmissionCard
                  submission={submission}
                  onReview={() => handleOpenDetail(submission)}
                  onDownload={() => handleDownload(submission)}
                />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Modals */}
      <SubmissionDetailModal
        submission={selectedSubmission}
        open={detailModalOpen}
        onClose={() => {
          setDetailModalOpen(false);
          setSelectedSubmission(null);
        }}
        onReview={() => handleOpenReview()}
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
    </div>
  );
};

export default Submissions;
