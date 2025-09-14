import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location?.pathname?.split('/')?.filter((x) => x);

  const breadcrumbMap = {
    'dashboard': 'Dashboard',
    'add-job-application': 'Add Job Application',
    'job-applications-list': 'Applications',
    'edit-job-application': 'Edit Application',
    'analytics-dashboard': 'Analytics'
  };

  const getBreadcrumbName = (pathname) => {
    return breadcrumbMap?.[pathname] || pathname?.charAt(0)?.toUpperCase() + pathname?.slice(1);
  };

  const getBreadcrumbPath = (index) => {
    return '/' + pathnames?.slice(0, index + 1)?.join('/');
  };

  if (pathnames?.length === 0 || (pathnames?.length === 1 && pathnames?.[0] === 'dashboard')) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
      <Link
        to="/dashboard"
        className="hover:text-foreground transition-hover flex items-center"
      >
        <Icon name="Home" size={16} className="mr-1" />
        Dashboard
      </Link>
      {pathnames?.map((pathname, index) => {
        const isLast = index === pathnames?.length - 1;
        const path = getBreadcrumbPath(index);
        const name = getBreadcrumbName(pathname);

        return (
          <React.Fragment key={path}>
            <Icon name="ChevronRight" size={16} className="text-border" />
            {isLast ? (
              <span className="text-foreground font-medium">{name}</span>
            ) : (
              <Link
                to={path}
                className="hover:text-foreground transition-hover"
              >
                {name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;