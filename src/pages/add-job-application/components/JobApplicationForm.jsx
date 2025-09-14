import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';


const JobApplicationForm = ({ onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    position: '',
    location: '',
    dateApplied: new Date()?.toISOString()?.split('T')?.[0],
    status: 'applied',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [charCount, setCharCount] = useState(0);

  const statusOptions = [
    { value: 'applied', label: 'Applied' },
    { value: 'interview', label: 'Interview' },
    { value: 'offer', label: 'Offer' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }

    // Update character count for notes
    if (field === 'notes') {
      setCharCount(value?.length);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.companyName?.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData?.position?.trim()) {
      newErrors.position = 'Position title is required';
    }

    if (!formData?.location?.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData?.dateApplied) {
      newErrors.dateApplied = 'Date applied is required';
    }

    if (formData?.notes?.length > 500) {
      newErrors.notes = 'Notes cannot exceed 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (saveAndAddAnother = false) => {
    if (validateForm()) {
      onSubmit(formData, saveAndAddAnother);
    }
  };

  const handleReset = () => {
    setFormData({
      companyName: '',
      position: '',
      location: '',
      dateApplied: new Date()?.toISOString()?.split('T')?.[0],
      status: 'applied',
      notes: ''
    });
    setErrors({});
    setCharCount(0);
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Job Application Details</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          iconName="RotateCcw"
          iconPosition="left"
        >
          Reset Form
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Company Name */}
        <div className="md:col-span-1">
          <Input
            label="Company Name"
            type="text"
            placeholder="Enter company name"
            value={formData?.companyName}
            onChange={(e) => handleInputChange('companyName', e?.target?.value)}
            error={errors?.companyName}
            required
          />
        </div>

        {/* Position Title */}
        <div className="md:col-span-1">
          <Input
            label="Position Title"
            type="text"
            placeholder="Enter position title"
            value={formData?.position}
            onChange={(e) => handleInputChange('position', e?.target?.value)}
            error={errors?.position}
            required
          />
        </div>

        {/* Location */}
        <div className="md:col-span-1">
          <Input
            label="Location"
            type="text"
            placeholder="Enter job location"
            value={formData?.location}
            onChange={(e) => handleInputChange('location', e?.target?.value)}
            error={errors?.location}
            required
          />
        </div>

        {/* Date Applied */}
        <div className="md:col-span-1">
          <Input
            label="Date Applied"
            type="date"
            value={formData?.dateApplied}
            onChange={(e) => handleInputChange('dateApplied', e?.target?.value)}
            error={errors?.dateApplied}
            required
          />
        </div>

        {/* Status */}
        <div className="md:col-span-2">
          <Select
            label="Application Status"
            options={statusOptions}
            value={formData?.status}
            onChange={(value) => handleInputChange('status', value)}
            placeholder="Select application status"
          />
        </div>

        {/* Notes */}
        <div className="md:col-span-2">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Notes
              <span className="text-muted-foreground ml-1">(Optional)</span>
            </label>
            <textarea
              className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
              rows={4}
              placeholder="Add notes about the application, interview details, or follow-up reminders..."
              value={formData?.notes}
              onChange={(e) => handleInputChange('notes', e?.target?.value)}
              maxLength={500}
            />
            <div className="flex justify-between items-center text-xs">
              <span className={`${errors?.notes ? 'text-error' : 'text-muted-foreground'}`}>
                {errors?.notes || 'Additional context and reminders'}
              </span>
              <span className={`${charCount > 450 ? 'text-warning' : 'text-muted-foreground'}`}>
                {charCount}/500
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Form Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-border">
        <Button
          variant="default"
          onClick={() => handleSubmit(false)}
          loading={isLoading}
          iconName="Save"
          iconPosition="left"
          className="sm:order-2"
        >
          Save Application
        </Button>
        
        <Button
          variant="outline"
          onClick={() => handleSubmit(true)}
          disabled={isLoading}
          iconName="Plus"
          iconPosition="left"
          className="sm:order-3"
        >
          Save & Add Another
        </Button>
        
        <Button
          variant="ghost"
          onClick={onCancel}
          disabled={isLoading}
          className="sm:order-1 sm:mr-auto"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default JobApplicationForm;