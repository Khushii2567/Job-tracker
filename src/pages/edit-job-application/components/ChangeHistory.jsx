import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChangeHistory = ({ jobId }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Mock change history data
  const changeHistory = [
    {
      id: 1,
      timestamp: '2024-01-20 14:30:00',
      user: 'John Doe',
      action: 'Status Updated',
      changes: [
        { field: 'Status', oldValue: 'Applied', newValue: 'Interview' }
      ],
      notes: 'Received call from HR for initial screening'
    },
    {
      id: 2,
      timestamp: '2024-01-18 09:15:00',
      user: 'John Doe',
      action: 'Notes Updated',
      changes: [
        { field: 'Notes', oldValue: 'Applied through website', newValue: 'Applied through website. HR contacted for phone screening.' }
      ],
      notes: null
    },
    {
      id: 3,
      timestamp: '2024-01-15 16:45:00',
      user: 'John Doe',
      action: 'Application Created',
      changes: [
        { field: 'Company', oldValue: null, newValue: 'TechCorp Solutions' },
        { field: 'Position', oldValue: null, newValue: 'Senior Frontend Developer' },
        { field: 'Status', oldValue: null, newValue: 'Applied' }
      ],
      notes: 'Initial application submission'
    }
  ];

  const getActionIcon = (action) => {
    switch (action) {
      case 'Application Created':
        return 'Plus';
      case 'Status Updated':
        return 'RefreshCw';
      case 'Notes Updated':
        return 'Edit3';
      case 'Document Added':
        return 'Paperclip';
      case 'Document Removed':
        return 'Trash2';
      default:
        return 'Clock';
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'Application Created':
        return 'text-success';
      case 'Status Updated':
        return 'text-primary';
      case 'Notes Updated':
        return 'text-warning';
      case 'Document Added':
        return 'text-primary';
      case 'Document Removed':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return {
      date: date?.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      time: date?.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
  };

  const formatFieldValue = (value) => {
    if (value === null || value === undefined) {
      return <span className="text-muted-foreground italic">None</span>;
    }
    return <span className="font-medium">{value}</span>;
  };

  const displayedHistory = isExpanded ? changeHistory : changeHistory?.slice(0, 3);

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="History" size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Change History</h3>
          </div>
          <div className="text-sm text-muted-foreground">
            {changeHistory?.length} {changeHistory?.length === 1 ? 'change' : 'changes'}
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Track all modifications made to this job application
        </p>
      </div>
      <div className="p-6">
        {changeHistory?.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Clock" size={24} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No changes recorded yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Changes will appear here as you update the application
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {displayedHistory?.map((change, index) => {
              const { date, time } = formatTimestamp(change?.timestamp);
              const isLast = index === displayedHistory?.length - 1;

              return (
                <div key={change?.id} className="relative">
                  {/* Timeline line */}
                  {!isLast && (
                    <div className="absolute left-6 top-12 w-0.5 h-full bg-border" />
                  )}
                  <div className="flex space-x-4">
                    {/* Timeline dot */}
                    <div className={`w-12 h-12 rounded-full border-2 border-border bg-card flex items-center justify-center flex-shrink-0 ${getActionColor(change?.action)}`}>
                      <Icon 
                        name={getActionIcon(change?.action)} 
                        size={16} 
                        className={getActionColor(change?.action)}
                      />
                    </div>

                    {/* Change content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-foreground">
                          {change?.action}
                        </h4>
                        <div className="text-xs text-muted-foreground">
                          {date} at {time}
                        </div>
                      </div>

                      {/* Changes list */}
                      <div className="space-y-2 mb-3">
                        {change?.changes?.map((fieldChange, changeIndex) => (
                          <div key={changeIndex} className="text-sm">
                            <span className="font-medium text-foreground">
                              {fieldChange?.field}:
                            </span>
                            <div className="ml-4 mt-1">
                              {fieldChange?.oldValue !== null && (
                                <div className="flex items-center space-x-2">
                                  <span className="text-muted-foreground">From:</span>
                                  {formatFieldValue(fieldChange?.oldValue)}
                                </div>
                              )}
                              <div className="flex items-center space-x-2">
                                <span className="text-muted-foreground">
                                  {fieldChange?.oldValue !== null ? 'To:' : 'Set to:'}
                                </span>
                                {formatFieldValue(fieldChange?.newValue)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Notes */}
                      {change?.notes && (
                        <div className="bg-muted/30 rounded-md p-3 text-sm text-muted-foreground">
                          <Icon name="MessageSquare" size={14} className="inline mr-2" />
                          {change?.notes}
                        </div>
                      )}

                      {/* User info */}
                      <div className="flex items-center space-x-2 mt-3 text-xs text-muted-foreground">
                        <Icon name="User" size={12} />
                        <span>Changed by {change?.user}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Show more/less button */}
            {changeHistory?.length > 3 && (
              <div className="text-center pt-4 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                  iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
                  iconPosition="right"
                >
                  {isExpanded 
                    ? 'Show Less' 
                    : `Show ${changeHistory?.length - 3} More Changes`
                  }
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChangeHistory;