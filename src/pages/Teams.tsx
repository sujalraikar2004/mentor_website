import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TeamCard } from '@/components/common/TeamCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockTeams } from '@/data/mockData';
import { Search, Filter, Grid, List, SlidersHorizontal, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

const Teams: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [mentorFilter, setMentorFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('progress');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const mentors = useMemo(() => {
    const uniqueMentors = [...new Set(mockTeams.map(t => t.mentor))];
    return uniqueMentors;
  }, []);

  const filteredTeams = useMemo(() => {
    let teams = [...mockTeams];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      teams = teams.filter(team =>
        team.name.toLowerCase().includes(query) ||
        team.description.toLowerCase().includes(query) ||
        team.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      teams = teams.filter(team => team.status === statusFilter);
    }

    // Mentor filter
    if (mentorFilter !== 'all') {
      teams = teams.filter(team => team.mentor === mentorFilter);
    }

    // Sort
    switch (sortBy) {
      case 'progress':
        teams.sort((a, b) => b.progress - a.progress);
        break;
      case 'progress-asc':
        teams.sort((a, b) => a.progress - b.progress);
        break;
      case 'name':
        teams.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'recent':
        teams.sort((a, b) => new Date(b.lastUpdate).getTime() - new Date(a.lastUpdate).getTime());
        break;
      case 'submissions':
        teams.sort((a, b) => b.submissionCount - a.submissionCount);
        break;
    }

    return teams;
  }, [searchQuery, statusFilter, mentorFilter, sortBy]);

  const statusCounts = useMemo(() => {
    return mockTeams.reduce((acc, team) => {
      acc[team.status] = (acc[team.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, []);

  return (
    <div className="space-y-6 animate-in">
      {/* Header Stats */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card/80 border border-border/50">
          <Users className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">{mockTeams.length}</span>
          <span className="text-sm text-muted-foreground">Total Teams</span>
        </div>
        <div className="flex gap-2">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status === statusFilter ? 'all' : status)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                status === statusFilter
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'bg-secondary/50 text-muted-foreground hover:bg-secondary/80'
              )}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search teams by name, description, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 bg-secondary/50 border-border/50 focus:border-primary/50"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <Select value={mentorFilter} onValueChange={setMentorFilter}>
            <SelectTrigger className="w-[180px] bg-secondary/50 border-border/50">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by Mentor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Mentors</SelectItem>
              {mentors.map(mentor => (
                <SelectItem key={mentor} value={mentor}>{mentor}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px] bg-secondary/50 border-border/50">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="progress">Progress (High to Low)</SelectItem>
              <SelectItem value="progress-asc">Progress (Low to High)</SelectItem>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="submissions">Most Submissions</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex rounded-lg border border-border/50 overflow-hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode('grid')}
              className={cn(
                'rounded-none',
                viewMode === 'grid' && 'bg-primary/20 text-primary'
              )}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode('list')}
              className={cn(
                'rounded-none',
                viewMode === 'list' && 'bg-primary/20 text-primary'
              )}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredTeams.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No teams found</h3>
          <p className="text-muted-foreground max-w-md">
            Try adjusting your search or filter criteria to find what you're looking for.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
              setMentorFilter('all');
            }}
            className="mt-4"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            Showing {filteredTeams.length} of {mockTeams.length} teams
          </p>
          <div className={cn(
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'
              : 'space-y-4'
          )}>
            {filteredTeams.map((team, index) => (
              <div
                key={team.id}
                className="animate-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <TeamCard team={team} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Teams;
