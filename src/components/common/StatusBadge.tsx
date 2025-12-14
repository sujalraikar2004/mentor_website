import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type Status = 'active' | 'inactive' | 'submitted' | 'reviewing' | 'pending' | 'approved' | 'rejected' | 'needs-revision' | 'draft' | 'scheduled' | 'sent';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

const statusConfig: Record<Status, { label: string; className: string }> = {
  active: { label: 'Active', className: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  inactive: { label: 'Inactive', className: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
  submitted: { label: 'Submitted', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  reviewing: { label: 'In Review', className: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  pending: { label: 'Pending', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  approved: { label: 'Approved', className: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  rejected: { label: 'Rejected', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
  'needs-revision': { label: 'Needs Revision', className: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  draft: { label: 'Draft', className: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
  scheduled: { label: 'Scheduled', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  sent: { label: 'Sent', className: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const config = statusConfig[status];
  
  return (
    <Badge
      variant="outline"
      className={cn(
        'text-xs font-medium border',
        config.className,
        className
      )}
    >
      {config.label}
    </Badge>
  );
};
