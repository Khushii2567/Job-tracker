import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActions = ({
  selectedCount,
  onBulkStatusUpdate,
  onBulkDelete,
  onBulkExport,
  onClearSelection
}) => {
  const [bulkStatus, setBulkStatus] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const statusOptions = [
    { value: '', label: 'Select status to update...' },
    { value: 'applied', label: 'Applied' },
    { value: 'interview', label: 'Interview' },
    { value: 'offer', label: 'Offer' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'withdrawn', label: 'Withdrawn' }
  ];

  const handleBulkStatusUpdate = () => {
    if (bulkStatus) {
      onBulkStatusUpdate(bulkStatus);
      setBulkStatus('');
    }
  };

  const handleBulkDelete = () => {
    onBulkDelete();
    setShowDeleteConfirm(false);
  };

  if (selectedCount === 0) return null;

  return (
    <div className="bg-primary text-primary-foreground rounded-lg p-4 mb-6 shadow-raised">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Icon name="CheckSquare" size={20} />
          <span className="font-medium">
            {selectedCount} {selectedCount === 1 ? 'application' : 'applications'} selected
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Update */}
          <div className="flex items-center space-x-2">
            <Select
              options={statusOptions}
              value={bulkStatus}
              onChange={setBulkStatus}
              className="w-48"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={handleBulkStatusUpdate}
              disabled={!bulkStatus}
              iconName="RefreshCw"
              iconPosition="left"
            >
              Update Status
            </Button>
          </div>

          {/* Export */}
          <Button
            variant="secondary"
            size="sm"
            onClick={onBulkExport}
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>

          {/* Delete */}
          {showDeleteConfirm ? (
            <div className="flex items-center space-x-2">
              <Button
                variant="destructive"
                size="sm"
                onClick={handleBulkDelete}
              >
                Confirm Delete
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
            </div>
          ) : (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setShowDeleteConfirm(true)}
              iconName="Trash2"
              iconPosition="left"
            >
              Delete
            </Button>
          )}

          {/* Clear Selection */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
            iconPosition="left"
            className="text-primary-foreground hover:text-primary-foreground hover:bg-primary/20"
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;