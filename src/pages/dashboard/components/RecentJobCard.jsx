import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import StatusBadge from '../../../components/ui/StatusBadge';
import Button from '../../../components/ui/Button';

const RecentJobCard = ({ job }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCompanyInitials = (companyName) => {
    return companyName?.split(' ')?.map(word => word?.charAt(0)?.toUpperCase())?.join('')?.substring(0, 2);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-raised transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          {/* Company Avatar */}
          <div className="flex items-center justify-center w-12 h-12 bg-accent rounded-lg border border-border">
            <span className="text-sm font-semibold text-accent-foreground">
              {getCompanyInitials(job?.company)}
            </span>
          </div>
          
          {/* Job Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-base font-semibold text-foreground truncate">
                  {job?.position}
                </h3>
                <p className="text-sm text-muted-foreground">{job?.company}</p>
              </div>
              <StatusBadge status={job?.status} size="sm" />
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={14} />
                <span>{job?.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Calendar" size={14} />
                <span>{formatDate(job?.dateApplied)}</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Edit"
                iconPosition="left"
                iconSize={14}
                asChild
              >
                <Link to={`/edit-job-application?id=${job?.id}`}>
                  Edit
                </Link>
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                iconName="Eye"
                iconPosition="left"
                iconSize={14}
              >
                View
              </Button>

              {job?.cvLink && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  iconSize={14}
                  onClick={() => window.open(job?.cvLink, '_blank')}
                >
                  CV
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentJobCard;