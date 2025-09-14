import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsSummary = () => {
  const metrics = [
    {
      id: 1,
      title: "Total Applications",
      value: 47,
      change: "+12%",
      trend: "up",
      icon: "FileText",
      description: "Applications submitted this month"
    },
    {
      id: 2,
      title: "Interview Rate",
      value: "23.4%",
      change: "+5.2%",
      trend: "up",
      icon: "Users",
      description: "Applications to interviews conversion"
    },
    {
      id: 3,
      title: "Avg Response Time",
      value: "8.5 days",
      change: "-1.2 days",
      trend: "down",
      icon: "Clock",
      description: "Average time to hear back"
    },
    {
      id: 4,
      title: "Success Rate",
      value: "12.8%",
      change: "+3.1%",
      trend: "up",
      icon: "Target",
      description: "Applications to offers conversion"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics?.map((metric) => (
        <div key={metric?.id} className="bg-card border border-border rounded-lg p-6 shadow-subtle hover:shadow-raised transition-hover">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${
              metric?.trend === 'up' ? 'bg-success/10' : 'bg-primary/10'
            }`}>
              <Icon 
                name={metric?.icon} 
                size={24} 
                color={metric?.trend === 'up' ? 'var(--color-success)' : 'var(--color-primary)'} 
              />
            </div>
            <div className={`flex items-center space-x-1 text-sm font-medium ${
              metric?.trend === 'up' ? 'text-success' : 'text-primary'
            }`}>
              <Icon 
                name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                size={16} 
              />
              <span>{metric?.change}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-foreground">{metric?.value}</h3>
            <p className="text-sm font-medium text-foreground">{metric?.title}</p>
            <p className="text-xs text-muted-foreground">{metric?.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsSummary;