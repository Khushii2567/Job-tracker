import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AnalyticsDashboard from './pages/analytics-dashboard';
import AddJobApplication from './pages/add-job-application';
import JobApplicationsList from './pages/job-applications-list';
import Dashboard from './pages/dashboard';
import EditJobApplication from './pages/edit-job-application';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AddJobApplication />} />
        <Route path="/analytics-dashboard" element={<AnalyticsDashboard />} />
        <Route path="/add-job-application" element={<AddJobApplication />} />
        <Route path="/job-applications-list" element={<JobApplicationsList />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/edit-job-application" element={<EditJobApplication />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
