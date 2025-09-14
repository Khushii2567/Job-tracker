import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MetricsSummary from './components/MetricsSummary';
import StatusPieChart from './components/StatusPieChart';
import ApplicationTrendsChart from './components/ApplicationTrendsChart';
import CompanyComparisonChart from './components/CompanyComparisonChart';
import DateRangeSelector from './components/DateRangeSelector';
import Icon from '../../components/AppIcon';

const AnalyticsDashboard = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 3 months ago
    endDate: new Date(),
    range: '3months'
  });

  const handleDateRangeChange = (newRange) => {
    setDateRange(newRange);
    // In a real app, this would trigger data refetch
    console.log('Date range changed:', newRange);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Analytics Dashboard - JobTracker Pro</title>
        <meta name="description" content="Analyze your job search patterns and optimize your application strategy with comprehensive data visualization and insights." />
      </Helmet>
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
              <p className="text-muted-foreground">
                Analyze your job search patterns and optimize your application strategy
              </p>
            </div>
            
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Calendar" size={16} />
                <span>Last updated: {new Date()?.toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Date Range Selector */}
          <DateRangeSelector onDateRangeChange={handleDateRangeChange} />

          {/* Metrics Summary */}
          <MetricsSummary />

          {/* Charts Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
            {/* Status Distribution */}
            <StatusPieChart />
            
            {/* Application Trends */}
            <ApplicationTrendsChart />
          </div>

          {/* Company Comparison - Full Width */}
          <div className="mb-8">
            <CompanyComparisonChart />
          </div>

          {/* Insights Section */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Icon name="Lightbulb" size={20} className="mr-2" />
              Key Insights & Recommendations
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full" />
                  <h4 className="font-medium text-foreground">Strong Performance</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your interview conversion rate of 23.4% is above industry average (15-20%). 
                  Keep focusing on quality applications.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-warning rounded-full" />
                  <h4 className="font-medium text-foreground">Opportunity Area</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Technology sector shows highest application volume but lower success rate. 
                  Consider diversifying into Finance or Healthcare.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <h4 className="font-medium text-foreground">Timing Insight</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  July showed peak performance with 8 interviews from 25 applications. 
                  Summer months may be optimal for your profile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnalyticsDashboard;