import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const StatisticsCard = ({ title, value, icon, color, description, linkTo, trend }) => {
  const colorClasses = {
    primary: 'bg-primary text-primary-foreground',
    success: 'bg-success text-success-foreground',
    warning: 'bg-warning text-warning-foreground',
    error: 'bg-error text-error-foreground',
    secondary: 'bg-secondary text-secondary-foreground'
  };

  const trendColors = {
    up: 'text-success',
    down: 'text-error',
    neutral: 'text-muted-foreground'
  };

  const CardContent = () => (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle hover:shadow-raised transition-all duration-200 hover-lift">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline space-x-2">
            <p className="text-3xl font-bold text-foreground">{value}</p>
            {trend && (
              <div className={`flex items-center text-sm ${trendColors?.[trend?.direction]}`}>
                <Icon 
                  name={trend?.direction === 'up' ? 'TrendingUp' : trend?.direction === 'down' ? 'TrendingDown' : 'Minus'} 
                  size={16} 
                  className="mr-1" 
                />
                <span>{trend?.value}</span>
              </div>
            )}
          </div>
          {description && (
            <p className="text-sm text-muted-foreground mt-2">{description}</p>
          )}
        </div>
        <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${colorClasses?.[color]}`}>
          <Icon name={icon} size={24} />
        </div>
      </div>
    </div>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} className="block">
        <CardContent />
      </Link>
    );
  }

  return <CardContent />;
};

export default StatisticsCard;