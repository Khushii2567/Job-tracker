import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications, onDismiss }) => {
  const [expandedNotifications, setExpandedNotifications] = useState(new Set());

  const toggleExpanded = (notificationId) => {
    const newExpanded = new Set(expandedNotifications);
    if (newExpanded?.has(notificationId)) {
      newExpanded?.delete(notificationId);
    } else {
      newExpanded?.add(notificationId);
    }
    setExpandedNotifications(newExpanded);
  };

  const getPriorityConfig = (priority) => {
    switch (priority) {
      case 'high':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20',
          icon: 'AlertTriangle'
        };
      case 'medium':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          icon: 'Clock'
        };
      case 'low':
        return {
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary/20',
          icon: 'Info'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          borderColor: 'border-border',
          icon: 'Bell'
        };
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.abs(now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date?.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    } else {
      return date?.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    }
  };

  if (!notifications || notifications?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          <Icon name="Bell" size={20} className="text-muted-foreground" />
        </div>
        <div className="text-center py-8">
          <Icon name="BellOff" size={48} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No notifications at the moment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">
            {notifications?.length} notification{notifications?.length !== 1 ? 's' : ''}
          </span>
          <Icon name="Bell" size={20} className="text-muted-foreground" />
        </div>
      </div>
      <div className="space-y-3">
        {notifications?.map((notification) => {
          const config = getPriorityConfig(notification?.priority);
          const isExpanded = expandedNotifications?.has(notification?.id);

          return (
            <div
              key={notification?.id}
              className={`border rounded-lg p-4 ${config?.bgColor} ${config?.borderColor} transition-all duration-200`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full ${config?.bgColor} ${config?.color}`}>
                    <Icon name={config?.icon} size={16} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-sm font-medium text-foreground">
                        {notification?.title}
                      </h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                        {formatDateTime(notification?.datetime)}
                      </span>
                    </div>
                    
                    <p className={`text-sm text-muted-foreground ${isExpanded ? '' : 'line-clamp-2'}`}>
                      {notification?.message}
                    </p>

                    {notification?.message?.length > 100 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExpanded(notification?.id)}
                        className="mt-2 p-0 h-auto text-xs"
                      >
                        {isExpanded ? 'Show less' : 'Show more'}
                      </Button>
                    )}

                    {notification?.actionRequired && (
                      <div className="flex items-center space-x-2 mt-3">
                        <Button variant="outline" size="sm">
                          {notification?.actionText || 'Take Action'}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDismiss(notification?.id)}
                  className="ml-2 p-1 h-auto"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NotificationPanel;