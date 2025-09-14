import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Button from '../../../components/ui/Button';

const CompanyComparisonChart = () => {
  const [viewMode, setViewMode] = useState('company');

  const companyData = [
    { name: 'Google', applications: 8, interviews: 3, offers: 1 },
    { name: 'Microsoft', applications: 6, interviews: 2, offers: 1 },
    { name: 'Amazon', applications: 7, interviews: 1, offers: 0 },
    { name: 'Meta', applications: 5, interviews: 2, offers: 1 },
    { name: 'Apple', applications: 4, interviews: 1, offers: 0 },
    { name: 'Netflix', applications: 3, interviews: 1, offers: 1 },
    { name: 'Tesla', applications: 5, interviews: 0, offers: 0 },
    { name: 'Uber', applications: 4, interviews: 1, offers: 0 }
  ];

  const industryData = [
    { name: 'Technology', applications: 28, interviews: 12, offers: 4 },
    { name: 'Finance', applications: 8, interviews: 3, offers: 1 },
    { name: 'Healthcare', applications: 6, interviews: 2, offers: 1 },
    { name: 'E-commerce', applications: 5, interviews: 1, offers: 0 }
  ];

  const currentData = viewMode === 'company' ? companyData : industryData;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-floating">
          <p className="text-sm font-medium text-popover-foreground mb-2">{label}</p>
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-0">
          Applications by {viewMode === 'company' ? 'Company' : 'Industry'}
        </h3>
        <div className="flex space-x-2">
          <Button
            variant={viewMode === 'company' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('company')}
          >
            By Company
          </Button>
          <Button
            variant={viewMode === 'industry' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('industry')}
          >
            By Industry
          </Button>
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="name" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              angle={viewMode === 'company' ? -45 : 0}
              textAnchor={viewMode === 'company' ? 'end' : 'middle'}
              height={viewMode === 'company' ? 80 : 60}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="applications" 
              fill="var(--color-primary)" 
              name="Applications"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="interviews" 
              fill="var(--color-warning)" 
              name="Interviews"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="offers" 
              fill="var(--color-success)" 
              name="Offers"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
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

export default CompanyComparisonChart;