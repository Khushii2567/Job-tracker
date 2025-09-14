import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import JobApplicationForm from './components/JobApplicationForm';
import DocumentUpload from './components/DocumentUpload';
import AutoSaveIndicator from './components/AutoSaveIndicator';
import Icon from '../../components/AppIcon';

const AddJobApplication = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [formData, setFormData] = useState({
    companyName: '',
    position: '',
    location: '',
    dateApplied: new Date()?.toISOString()?.split('T')?.[0],
    status: 'applied',
    notes: ''
  });

  // Mock job applications data for generating unique ID
  const mockApplications = [
    { id: 1, companyName: "Google", position: "Software Engineer" },
    { id: 2, companyName: "Microsoft", position: "Product Manager" },
    { id: 3, companyName: "Apple", position: "iOS Developer" }
  ];

  const handleFormSubmit = async (applicationData, saveAndAddAnother = false) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newApplication = {
        id: mockApplications?.length + 1,
        ...applicationData,
        documents: uploadedFiles,
        createdAt: new Date()?.toISOString(),
        updatedAt: new Date()?.toISOString()
      };

      console.log('New application saved:', newApplication);

      if (saveAndAddAnother) {
        // Reset form for new entry
        setFormData({
          companyName: '',
          position: '',
          location: '',
          dateApplied: new Date()?.toISOString()?.split('T')?.[0],
          status: 'applied',
          notes: ''
        });
        setUploadedFiles([]);
        
        // Show success message (in real app, use toast notification)
        alert('Application saved successfully! You can add another one.');
      } else {
        // Navigate to job applications list
        navigate('/job-applications-list', { 
          state: { message: 'Job application added successfully!' }
        });
      }
    } catch (error) {
      console.error('Error saving application:', error);
      alert('Failed to save application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (Object.values(formData)?.some(value => value?.trim()) || uploadedFiles?.length > 0) {
      const confirmLeave = window.confirm(
        'You have unsaved changes. Are you sure you want to leave?'
      );
      if (!confirmLeave) return;
    }
    navigate('/dashboard');
  };

  const handleFileUpload = (file, fileIdToRemove = null) => {
    if (fileIdToRemove) {
      // Remove file
      setUploadedFiles(prev => prev?.filter(f => f?.id !== fileIdToRemove));
    } else if (file) {
      // Add file
      setUploadedFiles(prev => [...prev, file]);
    }
  };

  const handleAutoSave = async (data) => {
    // Simulate auto-save to localStorage or server
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('draft-job-application', JSON.stringify({
          ...data,
          documents: uploadedFiles,
          lastSaved: new Date().toISOString()
        }));
        resolve();
      }, 500);
    });
  };

  // Load draft on component mount
  React.useEffect(() => {
    const draft = localStorage.getItem('draft-job-application');
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft);
        setFormData({
          companyName: parsedDraft?.companyName || '',
          position: parsedDraft?.position || '',
          location: parsedDraft?.location || '',
          dateApplied: parsedDraft?.dateApplied || new Date()?.toISOString()?.split('T')?.[0],
          status: parsedDraft?.status || 'applied',
          notes: parsedDraft?.notes || ''
        });
        if (parsedDraft?.documents) {
          setUploadedFiles(parsedDraft?.documents);
        }
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <Breadcrumb />
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Add Job Application</h1>
                <p className="mt-2 text-muted-foreground">
                  Track a new job opportunity and upload supporting documents
                </p>
              </div>
              
              <div className="mt-4 sm:mt-0">
                <AutoSaveIndicator 
                  formData={formData} 
                  onAutoSave={handleAutoSave}
                />
              </div>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 p-4 bg-accent rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="FileText" size={16} color="white" />
                </div>
                <span className="text-sm font-medium text-foreground">Application Details</span>
              </div>
              
              <div className="flex-1 h-px bg-border"></div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-muted border-2 border-border rounded-full flex items-center justify-center">
                  <Icon name="Upload" size={16} className="text-muted-foreground" />
                </div>
                <span className="text-sm text-muted-foreground">Documents</span>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="space-y-8">
            {/* Job Application Form */}
            <JobApplicationForm
              onSubmit={handleFormSubmit}
              onCancel={handleCancel}
              isLoading={isLoading}
            />

            {/* Document Upload */}
            <DocumentUpload
              onFileUpload={handleFileUpload}
              uploadedFiles={uploadedFiles}
            />
          </div>

          {/* Help Section */}
          <div className="mt-8 p-6 bg-accent rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="HelpCircle" size={20} className="text-primary mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Need Help?</h3>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p>
                    <strong>Quick Tips:</strong> Fill in all required fields to ensure your application is properly tracked.
                  </p>
                  <p>
                    <strong>Documents:</strong> Upload your resume, cover letter, or any relevant documents for this application.
                  </p>
                  <p>
                    <strong>Auto-save:</strong> Your progress is automatically saved as you type to prevent data loss.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddJobApplication;