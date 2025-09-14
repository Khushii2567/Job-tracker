import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const DocumentManager = ({ jobId }) => {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'John_Doe_Resume_2024.pdf',
      type: 'resume',
      size: '245 KB',
      uploadDate: '2024-01-15',
      url: '#'
    },
    {
      id: 2,
      name: 'Cover_Letter_TechCorp.pdf',
      type: 'cover-letter',
      size: '128 KB',
      uploadDate: '2024-01-15',
      url: '#'
    }
  ]);

  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const documentTypes = [
    { value: 'resume', label: 'Resume/CV', icon: 'FileText' },
    { value: 'cover-letter', label: 'Cover Letter', icon: 'Mail' },
    { value: 'portfolio', label: 'Portfolio', icon: 'Briefcase' },
    { value: 'certificate', label: 'Certificate', icon: 'Award' },
    { value: 'other', label: 'Other', icon: 'File' }
  ];

  const getDocumentIcon = (type) => {
    const docType = documentTypes?.find(dt => dt?.value === type);
    return docType ? docType?.icon : 'File';
  };

  const getDocumentTypeLabel = (type) => {
    const docType = documentTypes?.find(dt => dt?.value === type);
    return docType ? docType?.label : 'Document';
  };

  const handleFileUpload = async (files) => {
    if (!files || files?.length === 0) return;

    setIsUploading(true);

    try {
      // Mock file upload - in real app, this would upload to Firebase Storage
      for (let file of files) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const newDocument = {
          id: Date.now() + Math.random(),
          name: file?.name,
          type: 'other', // Default type, user can change later
          size: `${Math.round(file?.size / 1024)} KB`,
          uploadDate: new Date()?.toISOString()?.split('T')?.[0],
          url: URL.createObjectURL(file)
        };

        setDocuments(prev => [...prev, newDocument]);
      }
    } catch (error) {
      console.error('Error uploading files:', error);
    } finally {
      setIsUploading(false);
    }
  };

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
      handleFileUpload(e?.dataTransfer?.files);
    }
  };

  const handleFileInput = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      handleFileUpload(e?.target?.files);
    }
  };

  const handleDownload = (document) => {
    // Mock download - in real app, this would download from Firebase Storage
    console.log('Downloading document:', document?.name);
    
    // Create a temporary link to trigger download
    const link = document?.createElement('a');
    link.href = document?.url;
    link.download = document?.name;
    document?.body?.appendChild(link);
    link?.click();
    document?.body?.removeChild(link);
  };

  const handleDelete = (documentId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this document?');
    if (confirmDelete) {
      setDocuments(prev => prev?.filter(doc => doc?.id !== documentId));
    }
  };

  const handleTypeChange = (documentId, newType) => {
    setDocuments(prev => prev?.map(doc => 
      doc?.id === documentId ? { ...doc, type: newType } : doc
    ));
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Paperclip" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Document Management</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Manage documents associated with this job application
        </p>
      </div>
      <div className="p-6 space-y-6">
        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Upload" size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-foreground font-medium">
                Drop files here or click to upload
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Supports PDF, DOC, DOCX files up to 10MB
              </p>
            </div>
            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx"
              onChange={handleFileInput}
              className="hidden"
              id="file-upload"
              disabled={isUploading}
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => document.getElementById('file-upload')?.click()}
              loading={isUploading}
              iconName="Plus"
              iconPosition="left"
              disabled={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Choose Files'}
            </Button>
          </div>
        </div>

        {/* Documents List */}
        {documents?.length > 0 && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-foreground">Uploaded Documents</h4>
            <div className="space-y-3">
              {documents?.map((document) => (
                <div
                  key={document?.id}
                  className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon 
                        name={getDocumentIcon(document?.type)} 
                        size={18} 
                        className="text-primary" 
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {document?.name}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                        <span>{getDocumentTypeLabel(document?.type)}</span>
                        <span>{document?.size}</span>
                        <span>Uploaded {document?.uploadDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <select
                      value={document?.type}
                      onChange={(e) => handleTypeChange(document?.id, e?.target?.value)}
                      className="text-xs px-2 py-1 border border-border rounded bg-input text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    >
                      {documentTypes?.map(type => (
                        <option key={type?.value} value={type?.value}>
                          {type?.label}
                        </option>
                      ))}
                    </select>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDownload(document)}
                      className="h-8 w-8"
                    >
                      <Icon name="Download" size={14} />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(document?.id)}
                      className="h-8 w-8 text-error hover:text-error"
                    >
                      <Icon name="Trash2" size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {documents?.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="FileX" size={24} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No documents uploaded yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Upload your resume, cover letter, or other relevant documents
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentManager;