import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import StatusBadge from '../../../components/ui/StatusBadge';
import { Checkbox } from '../../../components/ui/Checkbox';

const ApplicationsTable = ({
  applications,
  selectedApplications,
  onSelectApplication,
  onSelectAll,
  onSort,
  sortConfig,
  onEdit,
  onDelete,
  onViewDetails,
  onDownloadCV
}) => {
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleSort = (key) => {
    const direction = sortConfig?.key === key && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig?.key !== key) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const handleDeleteClick = (id) => {
    setDeleteConfirm(id);
  };

  const handleDeleteConfirm = (id) => {
    onDelete(id);
    setDeleteConfirm(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isAllSelected = applications?.length > 0 && selectedApplications?.length === applications?.length;
  const isIndeterminate = selectedApplications?.length > 0 && selectedApplications?.length < applications?.length;

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isIndeterminate}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('company')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-hover"
                >
                  <span>Company</span>
                  <Icon name={getSortIcon('company')} size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('position')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-hover"
                >
                  <span>Position</span>
                  <Icon name={getSortIcon('position')} size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('dateApplied')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-hover"
                >
                  <span>Date Applied</span>
                  <Icon name={getSortIcon('dateApplied')} size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-sm font-medium text-foreground">Status</span>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-sm font-medium text-foreground">CV</span>
              </th>
              <th className="px-4 py-3 text-right">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {applications?.map((application) => (
              <tr key={application?.id} className="hover:bg-accent transition-hover">
                <td className="px-4 py-4">
                  <Checkbox
                    checked={selectedApplications?.includes(application?.id)}
                    onChange={(e) => onSelectApplication(application?.id, e?.target?.checked)}
                  />
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary-foreground">
                        {application?.company?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{application?.company}</div>
                      <div className="text-sm text-muted-foreground">{application?.location}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="font-medium text-foreground">{application?.position}</div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm text-foreground">{formatDate(application?.dateApplied)}</div>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={application?.status} size="sm" />
                </td>
                <td className="px-4 py-4">
                  {application?.cvFile ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDownloadCV(application?.id)}
                      iconName="Download"
                      iconPosition="left"
                    >
                      {application?.cvFile?.name}
                    </Button>
                  ) : (
                    <span className="text-sm text-muted-foreground">No CV</span>
                  )}
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onViewDetails(application?.id)}
                    >
                      <Icon name="Eye" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(application?.id)}
                    >
                      <Icon name="Edit" size={16} />
                    </Button>
                    {deleteConfirm === application?.id ? (
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="destructive"
                          size="xs"
                          onClick={() => handleDeleteConfirm(application?.id)}
                        >
                          Confirm
                        </Button>
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => setDeleteConfirm(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteClick(application?.id)}
                      >
                        <Icon name="Trash2" size={16} />
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Card View */}
      <div className="lg:hidden divide-y divide-border">
        {applications?.map((application) => (
          <div key={application?.id} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  checked={selectedApplications?.includes(application?.id)}
                  onChange={(e) => onSelectApplication(application?.id, e?.target?.checked)}
                />
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary-foreground">
                    {application?.company?.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-foreground">{application?.company}</div>
                  <div className="text-sm text-muted-foreground">{application?.position}</div>
                </div>
              </div>
              <StatusBadge status={application?.status} size="sm" />
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Date Applied:</span>
                <span className="text-foreground">{formatDate(application?.dateApplied)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Location:</span>
                <span className="text-foreground">{application?.location}</span>
              </div>
              {application?.cvFile && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">CV:</span>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => onDownloadCV(application?.id)}
                    iconName="Download"
                    iconPosition="left"
                  >
                    {application?.cvFile?.name}
                  </Button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewDetails(application?.id)}
                iconName="Eye"
                iconPosition="left"
              >
                View
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(application?.id)}
                iconName="Edit"
                iconPosition="left"
              >
                Edit
              </Button>
              {deleteConfirm === application?.id ? (
                <div className="flex items-center space-x-1">
                  <Button
                    variant="destructive"
                    size="xs"
                    onClick={() => handleDeleteConfirm(application?.id)}
                  >
                    Confirm
                  </Button>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => setDeleteConfirm(null)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteClick(application?.id)}
                  iconName="Trash2"
                  iconPosition="left"
                >
                  Delete
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {applications?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="FileText" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No applications found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search or filter criteria</p>
          <Button variant="outline" onClick={() => window.location.href = '/add-job-application'}>
            Add Your First Application
          </Button>
        </div>
      )}
    </div>
  );
};

export default ApplicationsTable;