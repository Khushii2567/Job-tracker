import React from 'react';

const StatusBadge = ({ status, size = 'default', className = '' }) => {
  const getStatusConfig = (status) => {
    const statusLower = status?.toLowerCase() || '';
    
    switch (statusLower) {
      case 'applied': case'pending':
        return {
          color: 'bg-primary text-primary-foreground',
          label: 'Applied'
        };
      case 'interview': case'interviewing':
        return {
          color: 'bg-warning text-warning-foreground',
          label: 'Interview'
        };
      case 'offer': case'accepted':
        return {
          color: 'bg-success text-success-foreground',
          label: 'Offer'
        };
      case 'rejected': case'declined':
        return {
          color: 'bg-error text-error-foreground',
          label: 'Rejected'
        };
      case 'withdrawn':
        return {
          color: 'bg-secondary text-secondary-foreground',
          label: 'Withdrawn'
        };
      default:
        return {
          color: 'bg-muted text-muted-foreground',
          label: status || 'Unknown'
        };
    }
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    default: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const config = getStatusConfig(status);
  const sizeClass = sizeClasses?.[size] || sizeClasses?.default;

  return (
    <span
      className={`inline-flex items-center rounded-md font-medium shadow-subtle ${config?.color} ${sizeClass} ${className}`}
    >
      {config?.label}
    </span>
  );
};

export default StatusBadge;