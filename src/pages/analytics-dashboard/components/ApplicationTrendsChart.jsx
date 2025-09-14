import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ApplicationTrendsChart = () => {
  const data = [
    { month: 'Jan', applications: 8, interviews: 2, offers: 1 },
    { month: 'Feb', applications: 12, interviews: 3, offers: 0 },
    { month: 'Mar', applications: 15, interviews: 4, offers: 2 },
    { month: 'Apr', applications: 18, interviews: 5, offers: 1 },
    { month: 'May', applications: 22, interviews: 6, offers: 3 },
    { month: 'Jun', applications: 19, interviews: 4, offers: 2 },
    { month: 'Jul', applications: 25, interviews: 8, offers: 4 },
    { month: 'Aug', applications: 21, interviews: 7, offers: 2 },
    { month: 'Sep', applications: 16, interviews: 5, offers: 1 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-floating">
          <p className="text-sm font-medium text-popover-foreground mb-2">{label} 2024</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <h3 className="text-lg font-semibold text-foreground mb-6">Application Trends Over Time</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="month" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="applications" 
              stroke="var(--color-primary)" 
              strokeWidth={3}
              dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              name="Applications"
            />
            <Line 
              type="monotone" 
              dataKey="interviews" 
              stroke="var(--color-warning)" 
              strokeWidth={3}
              dot={{ fill: 'var(--color-warning)', strokeWidth: 2, r: 4 }}
              name="Interviews"
            />
            <Line 
              type="monotone" 
              dataKey="offers" 
              stroke="var(--color-success)" 
              strokeWidth={3}
              dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
              name="Offers"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex flex-wrap justify-center gap-6 mt-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-sm text-foreground font-medium">Applications</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-warning" />
          <span className="text-sm text-foreground font-medium">Interviews</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-success" />
          <span className="text-sm text-foreground font-medium">Offers</span>
        </div>
      </div>
    </div>
  );
};

export default ApplicationTrendsChart;