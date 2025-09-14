import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const ExportModal = ({ isOpen, onClose, onExport, selectedCount }) => {
  const [exportFormat, setExportFormat] = useState('csv');
  const [exportScope, setExportScope] = useState('selected');
  const [includeFields, setIncludeFields] = useState({
    company: true,
    position: true,
    location: true,
    dateApplied: true,
    status: true,
    notes: true,
    cvFile: false
  });

  const formatOptions = [
    { value: 'csv', label: 'CSV (.csv)' },
    { value: 'excel', label: 'Excel (.xlsx)' },
    { value: 'json', label: 'JSON (.json)' }
  ];

  const scopeOptions = [
    { value: 'selected', label: `Selected applications (${selectedCount})` },
    { value: 'filtered', label: 'Current filtered results' },
    { value: 'all', label: 'All applications' }
  ];

  const handleFieldChange = (field, checked) => {
    setIncludeFields(prev => ({
      ...prev,
      [field]: checked
    }));
  };

  const handleExport = () => {
    const exportData = {
      format: exportFormat,
      scope: exportScope,
      fields: includeFields
    };
    onExport(exportData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg shadow-floating w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Export Applications</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Export Format */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Export Format
            </label>
            <Select
              options={formatOptions}
              value={exportFormat}
              onChange={setExportFormat}
            />
          </div>

          {/* Export Scope */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Export Scope
            </label>
            <Select
              options={scopeOptions}
              value={exportScope}
              onChange={setExportScope}
            />
          </div>

          {/* Include Fields */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Include Fields
            </label>
            <div className="space-y-3">
              <Checkbox
                label="Company Name"
                checked={includeFields?.company}
                onChange={(e) => handleFieldChange('company', e?.target?.checked)}
              />
              <Checkbox
                label="Position Title"
                checked={includeFields?.position}
                onChange={(e) => handleFieldChange('position', e?.target?.checked)}
              />
              <Checkbox
                label="Location"
                checked={includeFields?.location}
                onChange={(e) => handleFieldChange('location', e?.target?.checked)}
              />
              <Checkbox
                label="Date Applied"
                checked={includeFields?.dateApplied}
                onChange={(e) => handleFieldChange('dateApplied', e?.target?.checked)}
              />
              <Checkbox
                label="Application Status"
                checked={includeFields?.status}
                onChange={(e) => handleFieldChange('status', e?.target?.checked)}
              />
              <Checkbox
                label="Notes"
                checked={includeFields?.notes}
                onChange={(e) => handleFieldChange('notes', e?.target?.checked)}
              />
              <Checkbox
                label="CV File Name"
                checked={includeFields?.cvFile}
                onChange={(e) => handleFieldChange('cvFile', e?.target?.checked)}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleExport}
            iconName="Download"
            iconPosition="left"
          >
            Export Data
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;