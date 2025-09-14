import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterToolbar = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  dateRange,
  onDateRangeChange,
  onClearFilters,
  resultsCount
}) => {
  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'applied', label: 'Applied' },
    { value: 'interview', label: 'Interview' },
    { value: 'offer', label: 'Offer' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'withdrawn', label: 'Withdrawn' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-subtle">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
        {/* Search Input */}
        <div className="flex-1 min-w-0">
          <Input
            type="search"
            placeholder="Search by company or position..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Status Filter */}
        <div className="w-full lg:w-48">
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={onStatusFilterChange}
            placeholder="Filter by status"
          />
        </div>

        {/* Date Range Filters */}
        <div className="flex gap-2 w-full lg:w-auto">
          <Input
            type="date"
            value={dateRange?.start}
            onChange={(e) => onDateRangeChange({ ...dateRange, start: e?.target?.value })}
            className="w-full lg:w-40"
          />
          <Input
            type="date"
            value={dateRange?.end}
            onChange={(e) => onDateRangeChange({ ...dateRange, end: e?.target?.value })}
            className="w-full lg:w-40"
          />
        </div>

        {/* Clear Filters Button */}
        <Button
          variant="outline"
          onClick={onClearFilters}
          iconName="X"
          iconPosition="left"
          className="w-full lg:w-auto"
        >
          Clear
        </Button>
      </div>
      {/* Results Count */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Search" size={16} />
          <span>
            {resultsCount} {resultsCount === 1 ? 'application' : 'applications'} found
          </span>
        </div>
      </div>
    </div>
  );
};

export default FilterToolbar;