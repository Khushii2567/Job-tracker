import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';

import Button from '../../components/ui/Button';
import FilterToolbar from './components/FilterToolbar';
import ApplicationsTable from './components/ApplicationsTable';
import BulkActions from './components/BulkActions';
import Pagination from './components/Pagination';
import ExportModal from './components/ExportModal';

const JobApplicationsList = () => {
  const navigate = useNavigate();
  
  // Mock data
  const mockApplications = [
    {
      id: 1,
      company: "Google",
      position: "Senior Software Engineer",
      location: "Mountain View, CA",
      dateApplied: "2024-01-15",
      status: "interview",
      notes: "Applied through referral. Technical interview scheduled for next week.",
      cvFile: { name: "resume_google.pdf", url: "/files/resume_google.pdf" }
    },
    {
      id: 2,
      company: "Microsoft",
      position: "Product Manager",
      location: "Seattle, WA",
      dateApplied: "2024-01-12",
      status: "applied",
      notes: "Submitted application via company website. Waiting for response.",
      cvFile: { name: "resume_microsoft.pdf", url: "/files/resume_microsoft.pdf" }
    },
    {
      id: 3,
      company: "Apple",
      position: "iOS Developer",
      location: "Cupertino, CA",
      dateApplied: "2024-01-10",
      status: "offer",
      notes: "Received offer! Salary negotiation in progress.",
      cvFile: { name: "resume_apple.pdf", url: "/files/resume_apple.pdf" }
    },
    {
      id: 4,
      company: "Meta",
      position: "Data Scientist",
      location: "Menlo Park, CA",
      dateApplied: "2024-01-08",
      status: "rejected",
      notes: "Completed all interview rounds but didn\'t get selected.",
      cvFile: { name: "resume_meta.pdf", url: "/files/resume_meta.pdf" }
    },
    {
      id: 5,
      company: "Amazon",
      position: "Cloud Solutions Architect",
      location: "Austin, TX",
      dateApplied: "2024-01-05",
      status: "interview",
      notes: "Phone screening completed. Onsite interview scheduled.",
      cvFile: { name: "resume_amazon.pdf", url: "/files/resume_amazon.pdf" }
    },
    {
      id: 6,
      company: "Netflix",
      position: "Frontend Engineer",
      location: "Los Gatos, CA",
      dateApplied: "2024-01-03",
      status: "applied",
      notes: "Applied through LinkedIn. No response yet.",
      cvFile: null
    },
    {
      id: 7,
      company: "Tesla",
      position: "Software Engineer",
      location: "Palo Alto, CA",
      dateApplied: "2024-01-01",
      status: "withdrawn",
      notes: "Withdrew application due to better opportunity.",
      cvFile: { name: "resume_tesla.pdf", url: "/files/resume_tesla.pdf" }
    },
    {
      id: 8,
      company: "Spotify",
      position: "Backend Developer",
      location: "New York, NY",
      dateApplied: "2023-12-28",
      status: "interview",
      notes: "Technical assessment completed. Waiting for next round.",
      cvFile: { name: "resume_spotify.pdf", url: "/files/resume_spotify.pdf" }
    },
    {
      id: 9,
      company: "Airbnb",
      position: "Full Stack Developer",
      location: "San Francisco, CA",
      dateApplied: "2023-12-25",
      status: "applied",
      notes: "Application submitted during holiday season.",
      cvFile: { name: "resume_airbnb.pdf", url: "/files/resume_airbnb.pdf" }
    },
    {
      id: 10,
      company: "Uber",
      position: "Mobile Developer",
      location: "San Francisco, CA",
      dateApplied: "2023-12-20",
      status: "rejected",
      notes: "Didn\'t pass the coding challenge.",
      cvFile: { name: "resume_uber.pdf", url: "/files/resume_uber.pdf" }
    }
  ];

  // State management
  const [applications, setApplications] = useState(mockApplications);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [sortConfig, setSortConfig] = useState({ key: 'dateApplied', direction: 'desc' });
  const [selectedApplications, setSelectedApplications] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showExportModal, setShowExportModal] = useState(false);

  // Filtered and sorted applications
  const filteredApplications = useMemo(() => {
    let filtered = [...applications];

    // Search filter
    if (searchQuery) {
      filtered = filtered?.filter(app =>
        app?.company?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        app?.position?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered?.filter(app => app?.status === statusFilter);
    }

    // Date range filter
    if (dateRange?.start) {
      filtered = filtered?.filter(app => new Date(app.dateApplied) >= new Date(dateRange.start));
    }
    if (dateRange?.end) {
      filtered = filtered?.filter(app => new Date(app.dateApplied) <= new Date(dateRange.end));
    }

    // Sort
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'dateApplied') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [applications, searchQuery, statusFilter, dateRange, sortConfig]);

  // Paginated applications
  const paginatedApplications = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredApplications?.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredApplications, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredApplications?.length / itemsPerPage);

  // Event handlers
  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handleDateRangeChange = (range) => {
    setDateRange(range);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setDateRange({ start: '', end: '' });
    setCurrentPage(1);
  };

  const handleSort = (config) => {
    setSortConfig(config);
  };

  const handleSelectApplication = (id, checked) => {
    if (checked) {
      setSelectedApplications(prev => [...prev, id]);
    } else {
      setSelectedApplications(prev => prev?.filter(appId => appId !== id));
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedApplications(paginatedApplications?.map(app => app?.id));
    } else {
      setSelectedApplications([]);
    }
  };

  const handleClearSelection = () => {
    setSelectedApplications([]);
  };

  const handleEdit = (id) => {
    navigate(`/edit-job-application?id=${id}`);
  };

  const handleDelete = (id) => {
    setApplications(prev => prev?.filter(app => app?.id !== id));
    setSelectedApplications(prev => prev?.filter(appId => appId !== id));
  };

  const handleViewDetails = (id) => {
    // Navigate to job details page (would be implemented)
    console.log('View details for application:', id);
  };

  const handleDownloadCV = (id) => {
    const application = applications?.find(app => app?.id === id);
    if (application?.cvFile) {
      // Simulate file download
      console.log('Downloading CV:', application?.cvFile?.name);
      // In real app: window.open(application.cvFile.url, '_blank');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    setApplications(prev =>
      prev?.map(app =>
        selectedApplications?.includes(app?.id)
          ? { ...app, status }
          : app
      )
    );
    setSelectedApplications([]);
  };

  const handleBulkDelete = () => {
    setApplications(prev =>
      prev?.filter(app => !selectedApplications?.includes(app?.id))
    );
    setSelectedApplications([]);
  };

  const handleBulkExport = () => {
    setShowExportModal(true);
  };

  const handleExport = (exportData) => {
    // Simulate export functionality
    console.log('Exporting data:', exportData);
    
    let dataToExport = [];
    
    if (exportData?.scope === 'selected') {
      dataToExport = applications?.filter(app => selectedApplications?.includes(app?.id));
    } else if (exportData?.scope === 'filtered') {
      dataToExport = filteredApplications;
    } else {
      dataToExport = applications;
    }

    // Filter fields based on selection
    const filteredData = dataToExport?.map(app => {
      let filtered = {};
      Object.keys(exportData?.fields)?.forEach(field => {
        if (exportData?.fields?.[field]) {
          if (field === 'cvFile') {
            filtered[field] = app?.[field]?.name || '';
          } else {
            filtered[field] = app?.[field];
          }
        }
      });
      return filtered;
    });

    console.log('Filtered export data:', filteredData);
    // In real app: generate and download file based on format
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedApplications([]);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
    setSelectedApplications([]);
  };

  // Clear selection when page changes
  useEffect(() => {
    setSelectedApplications([]);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Job Applications</h1>
              <p className="text-muted-foreground">
                Manage and track all your job applications in one place
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <Button
                variant="outline"
                onClick={() => setShowExportModal(true)}
                iconName="Download"
                iconPosition="left"
              >
                Export
              </Button>
              <Button
                variant="default"
                onClick={() => navigate('/add-job-application')}
                iconName="Plus"
                iconPosition="left"
              >
                Add Application
              </Button>
            </div>
          </div>

          {/* Filter Toolbar */}
          <FilterToolbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            statusFilter={statusFilter}
            onStatusFilterChange={handleStatusFilterChange}
            dateRange={dateRange}
            onDateRangeChange={handleDateRangeChange}
            onClearFilters={handleClearFilters}
            resultsCount={filteredApplications?.length}
          />

          {/* Bulk Actions */}
          <BulkActions
            selectedCount={selectedApplications?.length}
            onBulkStatusUpdate={handleBulkStatusUpdate}
            onBulkDelete={handleBulkDelete}
            onBulkExport={handleBulkExport}
            onClearSelection={handleClearSelection}
          />

          {/* Applications Table */}
          <ApplicationsTable
            applications={paginatedApplications}
            selectedApplications={selectedApplications}
            onSelectApplication={handleSelectApplication}
            onSelectAll={handleSelectAll}
            onSort={handleSort}
            sortConfig={sortConfig}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onViewDetails={handleViewDetails}
            onDownloadCV={handleDownloadCV}
          />

          {/* Pagination */}
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredApplications?.length}
              itemsPerPage={itemsPerPage}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
            />
          </div>
        </div>
      </main>
      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExport}
        selectedCount={selectedApplications?.length}
      />
    </div>
  );
};

export default JobApplicationsList;