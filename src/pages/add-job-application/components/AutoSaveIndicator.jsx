import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AutoSaveIndicator = ({ formData, onAutoSave }) => {
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saving', 'saved', 'error'
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    // Skip auto-save if form is empty
    const hasData = Object.values(formData)?.some(value => 
      typeof value === 'string' ? value?.trim() : value
    );
    
    if (!hasData) return;

    setSaveStatus('saving');
    
    const timeoutId = setTimeout(() => {
      // Simulate auto-save
      onAutoSave(formData)?.then(() => {
          setSaveStatus('saved');
          setLastSaved(new Date());
        })?.catch(() => {
          setSaveStatus('error');
        });
    }, 2000); // Auto-save after 2 seconds of inactivity

    return () => clearTimeout(timeoutId);
  }, [formData, onAutoSave]);

  const formatLastSaved = (date) => {
    if (!date) return '';
    
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) {
      return 'just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else {
      return date?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  };

  const getStatusConfig = () => {
    switch (saveStatus) {
      case 'saving':
        return {
          icon: 'Loader2',
          text: 'Saving...',
          className: 'text-primary animate-spin'
        };
      case 'saved':
        return {
          icon: 'Check',
          text: lastSaved ? `Saved ${formatLastSaved(lastSaved)}` : 'Saved',
          className: 'text-success'
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          text: 'Save failed',
          className: 'text-error'
        };
      default:
        return {
          icon: 'Save',
          text: 'Not saved',
          className: 'text-muted-foreground'
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="flex items-center space-x-2 text-sm">
      <Icon 
        name={statusConfig?.icon} 
        size={14} 
        className={statusConfig?.className}
      />
      <span className={statusConfig?.className}>
        {statusConfig?.text}
      </span>
    </div>
  );
};

export default AutoSaveIndicator;