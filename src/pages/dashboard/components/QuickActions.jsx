import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button
          variant="default"
          size="lg"
          iconName="Plus"
          iconPosition="left"
          fullWidth
          asChild
        >
          <Link to="/add-job-application">
            Add New Job Application
          </Link>
        </Button>

        <Button
          variant="outline"
          size="lg"
          iconName="FileText"
          iconPosition="left"
          fullWidth
          asChild
        >
          <Link to="/job-applications-list">
            View All Applications
          </Link>
        </Button>

        <Button
          variant="secondary"
          size="lg"
          iconName="BarChart3"
          iconPosition="left"
          fullWidth
          asChild
        >
          <Link to="/analytics-dashboard">
            View Analytics
          </Link>
        </Button>

        <Button
          variant="ghost"
          size="lg"
          iconName="Download"
          iconPosition="left"
          fullWidth
          onClick={() => {
            // Mock export functionality
            console.log('Exporting applications data...');
            // In real implementation, this would trigger CSV/Excel export
          }}
        >
          Export Data
        </Button>
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <h3 className="text-sm font-medium text-foreground mb-3">Recent Actions</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Last application added</span>
            <span className="text-foreground">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Last data export</span>
            <span className="text-foreground">3 days ago</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Profile last updated</span>
            <span className="text-foreground">1 week ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;