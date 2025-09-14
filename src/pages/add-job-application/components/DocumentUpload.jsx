import React, { useState, useRef } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const DocumentUpload = ({ onFileUpload, uploadedFiles = [] }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword'];
  const maxFileSize = 5 * 1024 * 1024; // 5MB

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(e?.dataTransfer?.files);
    }
  };

  const handleFileSelect = (e) => {
    if (e?.target?.files) {
      handleFiles(e?.target?.files);
    }
  };

  const handleFiles = (files) => {
    Array.from(files)?.forEach(file => {
      if (validateFile(file)) {
        simulateUpload(file);
      }
    });
  };

  const validateFile = (file) => {
    if (!allowedTypes?.includes(file?.type)) {
      alert('Please upload only PDF or Word documents');
      return false;
    }
    
    if (file?.size > maxFileSize) {
      alert('File size must be less than 5MB');
      return false;
    }
    
    return true;
  };

  const simulateUpload = (file) => {
    const fileId = Date.now() + Math.random();
    
    // Simulate upload progress
    setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const currentProgress = prev?.[fileId] || 0;
        const newProgress = currentProgress + Math.random() * 30;
        
        if (newProgress >= 100) {
          clearInterval(interval);
          // Simulate successful upload
          const uploadedFile = {
            id: fileId,
            name: file?.name,
            size: file?.size,
            type: file?.type,
            url: `https://storage.googleapis.com/mock-bucket/${file?.name}`,
            uploadedAt: new Date()?.toISOString()
          };
          onFileUpload(uploadedFile);
          
          // Remove from progress tracking
          setTimeout(() => {
            setUploadProgress(prev => {
              const newProgress = { ...prev };
              delete newProgress?.[fileId];
              return newProgress;
            });
          }, 1000);
          
          return { ...prev, [fileId]: 100 };
        }
        
        return { ...prev, [fileId]: newProgress };
      });
    }, 200);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const getFileIcon = (fileType) => {
    if (fileType?.includes('pdf')) return 'FileText';
    if (fileType?.includes('word') || fileType?.includes('document')) return 'FileText';
    return 'File';
  };

  const handleRemoveFile = (fileId) => {
    // In a real app, this would delete from Firebase Storage
    onFileUpload(null, fileId);
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Documents</h2>
        <span className="text-sm text-muted-foreground">PDF, DOCX (Max 5MB)</span>
      </div>
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Upload" size={24} className="text-primary" />
            </div>
          </div>
          
          <div>
            <p className="text-foreground font-medium">
              Drop your files here, or{' '}
              <button
                type="button"
                onClick={() => fileInputRef?.current?.click()}
                className="text-primary hover:text-primary/80 underline"
              >
                browse
              </button>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Upload your resume, cover letter, or other documents
            </p>
          </div>
        </div>
      </div>
      {/* Upload Progress */}
      {Object.keys(uploadProgress)?.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-medium text-foreground">Uploading...</h3>
          {Object.entries(uploadProgress)?.map(([fileId, progress]) => (
            <div key={fileId} className="bg-muted rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-foreground">Uploading document...</span>
                <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-border rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Uploaded Files */}
      {uploadedFiles?.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-medium text-foreground">Uploaded Documents</h3>
          {uploadedFiles?.map((file) => (
            <div key={file?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                  <Icon name={getFileIcon(file?.type)} size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{file?.name}</p>
                  <p className="text-xs text-muted-foreground">{formatFileSize(file?.size)}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open(file?.url, '_blank')}
                  iconName="ExternalLink"
                  iconPosition="left"
                >
                  View
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveFile(file?.id)}
                  iconName="Trash2"
                  className="text-error hover:text-error"
                />
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Upload Tips */}
      <div className="mt-6 p-4 bg-accent rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-foreground mb-1">Upload Tips:</p>
            <ul className="text-muted-foreground space-y-1">
              <li>• Upload your most recent resume or CV</li>
              <li>• Include cover letters specific to this application</li>
              <li>• Add any portfolio or work samples if relevant</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentUpload;