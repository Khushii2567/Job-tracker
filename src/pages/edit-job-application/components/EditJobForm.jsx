import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const EditJobForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const jobId = searchParams?.get('id');

  const [formData, setFormData] = useState({
    company: '',
    position: '',
    location: '',
    dateApplied: '',
    status: '',
    notes: '',
    salary: '',
    jobType: '',
    applicationSource: ''
  });

  const [originalData, setOriginalData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [errors, setErrors] = useState({});

  // Mock job data - in real app, this would come from API/database
  const mockJobData = {
    1: {
      id: 1,
      company: "TechCorp Solutions",
      position: "Senior Frontend Developer",
      location: "San Francisco, CA",
      dateApplied: "2024-01-15",
      status: "interview",
      notes: "Great company culture. Had initial phone screening with HR. Technical interview scheduled for next week. They seem interested in my React and TypeScript experience.",
      salary: "120000",
      jobType: "full-time",
      applicationSource: "linkedin"
    },
    2: {
      id: 2,
      company: "StartupXYZ",
      position: "Full Stack Engineer",
      location: "Remote",
      dateApplied: "2024-01-10",
      status: "applied",
      notes: "Applied through their website. No response yet. Company looks promising with good growth potential.",
      salary: "95000",
      jobType: "full-time",
      applicationSource: "company-website"
    }
  };

  const statusOptions = [
    { value: 'applied', label: 'Applied' },
    { value: 'interview', label: 'Interview' },
    { value: 'offer', label: 'Offer' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'withdrawn', label: 'Withdrawn' }
  ];

  const jobTypeOptions = [
    { value: 'full-time', label: 'Full Time' },
    { value: 'part-time', label: 'Part Time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' },
    { value: 'freelance', label: 'Freelance' }
  ];

  const applicationSourceOptions = [
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'indeed', label: 'Indeed' },
    { value: 'glassdoor', label: 'Glassdoor' },
    { value: 'company-website', label: 'Company Website' },
    { value: 'referral', label: 'Referral' },
    { value: 'job-board', label: 'Job Board' },
    { value: 'other', label: 'Other' }
  ];

  useEffect(() => {
    // Load job data based on ID
    if (jobId && mockJobData?.[jobId]) {
      const jobData = mockJobData?.[jobId];
      setFormData(jobData);
      setOriginalData(jobData);
    } else {
      // If no valid job ID, redirect to job list
      navigate('/job-applications-list');
    }
  }, [jobId, navigate]);

  useEffect(() => {
    // Check for changes
    const hasFormChanges = JSON.stringify(formData) !== JSON.stringify(originalData);
    setHasChanges(hasFormChanges);
  }, [formData, originalData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error for this field
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.company?.trim()) {
      newErrors.company = 'Company name is required';
    }

    if (!formData?.position?.trim()) {
      newErrors.position = 'Position is required';
    }

    if (!formData?.location?.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData?.dateApplied) {
      newErrors.dateApplied = 'Date applied is required';
    }

    if (!formData?.status) {
      newErrors.status = 'Status is required';
    }

    if (formData?.salary && isNaN(formData?.salary)) {
      newErrors.salary = 'Salary must be a valid number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Mock API call - in real app, this would update the job in database
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Updated job application:', formData);
      
      // Navigate back to job list with success message
      navigate('/job-applications-list', { 
        state: { 
          message: 'Job application updated successfully!',
          type: 'success'
        }
      });
    } catch (error) {
      console.error('Error updating job application:', error);
      setErrors({ submit: 'Failed to update job application. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (hasChanges) {
      const confirmLeave = window.confirm(
        'You have unsaved changes. Are you sure you want to leave without saving?'
      );
      if (!confirmLeave) {
        return;
      }
    }
    navigate('/job-applications-list');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'applied':
        return 'text-primary';
      case 'interview':
        return 'text-warning';
      case 'offer':
        return 'text-success';
      case 'rejected':
        return 'text-error';
      case 'withdrawn':
        return 'text-secondary';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Edit Job Application</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Update your job application details and track your progress
            </p>
          </div>
          {hasChanges && (
            <div className="flex items-center space-x-2 text-warning">
              <Icon name="AlertCircle" size={16} />
              <span className="text-sm font-medium">Unsaved changes</span>
            </div>
          )}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {errors?.submit && (
          <div className="bg-error/10 border border-error/20 rounded-md p-4">
            <div className="flex items-center space-x-2">
              <Icon name="AlertCircle" size={16} className="text-error" />
              <span className="text-sm text-error">{errors?.submit}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Company Name"
            type="text"
            placeholder="Enter company name"
            value={formData?.company}
            onChange={(e) => handleInputChange('company', e?.target?.value)}
            error={errors?.company}
            required
            className="col-span-1"
          />

          <Input
            label="Position"
            type="text"
            placeholder="Enter job position"
            value={formData?.position}
            onChange={(e) => handleInputChange('position', e?.target?.value)}
            error={errors?.position}
            required
            className="col-span-1"
          />

          <Input
            label="Location"
            type="text"
            placeholder="Enter job location"
            value={formData?.location}
            onChange={(e) => handleInputChange('location', e?.target?.value)}
            error={errors?.location}
            required
            className="col-span-1"
          />

          <Input
            label="Date Applied"
            type="date"
            value={formData?.dateApplied}
            onChange={(e) => handleInputChange('dateApplied', e?.target?.value)}
            error={errors?.dateApplied}
            required
            className="col-span-1"
          />

          <div className="col-span-1">
            <Select
              label="Application Status"
              options={statusOptions}
              value={formData?.status}
              onChange={(value) => handleInputChange('status', value)}
              error={errors?.status}
              required
              className="w-full"
            />
            {formData?.status && (
              <div className="flex items-center space-x-2 mt-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(formData?.status)?.replace('text-', 'bg-')}`} />
                <span className={`text-sm font-medium ${getStatusColor(formData?.status)}`}>
                  {statusOptions?.find(opt => opt?.value === formData?.status)?.label}
                </span>
              </div>
            )}
          </div>

          <Input
            label="Expected Salary"
            type="number"
            placeholder="Enter expected salary (USD)"
            value={formData?.salary}
            onChange={(e) => handleInputChange('salary', e?.target?.value)}
            error={errors?.salary}
            className="col-span-1"
          />

          <div className="col-span-1">
            <Select
              label="Job Type"
              options={jobTypeOptions}
              value={formData?.jobType}
              onChange={(value) => handleInputChange('jobType', value)}
              placeholder="Select job type"
              className="w-full"
            />
          </div>

          <div className="col-span-1">
            <Select
              label="Application Source"
              options={applicationSourceOptions}
              value={formData?.applicationSource}
              onChange={(value) => handleInputChange('applicationSource', value)}
              placeholder="Where did you apply?"
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Notes
          </label>
          <textarea
            className="w-full min-h-[120px] px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
            placeholder="Add notes about this application, interview details, or any other relevant information..."
            value={formData?.notes}
            onChange={(e) => handleInputChange('notes', e?.target?.value)}
            rows={5}
          />
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>Optional field for additional details</span>
            <span>{formData?.notes?.length} characters</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
          <Button
            type="submit"
            variant="default"
            loading={isLoading}
            iconName="Save"
            iconPosition="left"
            className="sm:order-2"
            disabled={!hasChanges}
          >
            {isLoading ? 'Updating...' : 'Update Application'}
          </Button>
          
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            iconName="X"
            iconPosition="left"
            className="sm:order-1"
            disabled={isLoading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditJobForm;