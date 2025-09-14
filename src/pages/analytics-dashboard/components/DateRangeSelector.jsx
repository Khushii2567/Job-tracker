import React, { useState } from 'react';
import Button from '../../../components/ui/Button';


const DateRangeSelector = ({ onDateRangeChange }) => {
  const [selectedRange, setSelectedRange] = useState('3months');
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  const presetRanges = [
    { id: '1month', label: 'Last Month', days: 30 },
    { id: '3months', label: 'Last 3 Months', days: 90 },
    { id: '6months', label: 'Last 6 Months', days: 180 },
    { id: '1year', label: 'Last Year', days: 365 },
    { id: 'custom', label: 'Custom Range', days: null }
  ];

  const handleRangeSelect = (rangeId) => {
    setSelectedRange(rangeId);
    
    if (rangeId === 'custom') {
      setIsCustomOpen(true);
      return;
    }
    
    setIsCustomOpen(false);
    const range = presetRanges?.find(r => r?.id === rangeId);
    const endDate = new Date();
    const startDate = new Date();
    startDate?.setDate(startDate?.getDate() - range?.days);
    
    onDateRangeChange && onDateRangeChange({ startDate, endDate, range: rangeId });
  };

  const handleCustomApply = () => {
    if (customStartDate && customEndDate) {
      const startDate = new Date(customStartDate);
      const endDate = new Date(customEndDate);
      
      if (startDate <= endDate) {
        onDateRangeChange && onDateRangeChange({ startDate, endDate, range: 'custom' });
        setIsCustomOpen(false);
      }
    }
  };

  const handleExportData = () => {
    // Mock CSV export functionality
    const csvData = `Date,Company,Position,Status,Response Time
2024-09-10,Google,Software Engineer,Interview,5 days
2024-09-08,Microsoft,Product Manager,Applied,2 days
2024-09-05,Amazon,Data Scientist,Rejected,12 days
2024-09-03,Meta,Frontend Developer,Offer,8 days
2024-09-01,Apple,iOS Developer,Interview,6 days`;
    
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `job-analytics-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    window.URL?.revokeObjectURL(url);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Time Period Analysis</h3>
          
          <div className="flex flex-wrap gap-2">
            {presetRanges?.map((range) => (
              <Button
                key={range?.id}
                variant={selectedRange === range?.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleRangeSelect(range?.id)}
              >
                {range?.label}
              </Button>
            ))}
          </div>
          
          {isCustomOpen && (
            <div className="flex flex-col sm:flex-row sm:items-end space-y-3 sm:space-y-0 sm:space-x-3 p-4 bg-muted rounded-lg">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Start Date</label>
                <input
                  type="date"
                  value={customStartDate}
                  onChange={(e) => setCustomStartDate(e?.target?.value)}
                  className="px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">End Date</label>
                <input
                  type="date"
                  value={customEndDate}
                  onChange={(e) => setCustomEndDate(e?.target?.value)}
                  className="px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleCustomApply}
                  disabled={!customStartDate || !customEndDate}
                >
                  Apply
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsCustomOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportData}
            iconName="Download"
            iconPosition="left"
          >
            Export Data
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
          >
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DateRangeSelector;