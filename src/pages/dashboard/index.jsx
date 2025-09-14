import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import StatisticsCard from './components/StatisticsCard';
import RecentJobCard from './components/RecentJobCard';
import NotificationPanel from './components/NotificationPanel';
import QuickActions from './components/QuickActions';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const Dashboard = () => {
  const [notifications, setNotifications] = useState([]);

  // Mock data for job applications
  const mockJobApplications = [
    {
      id: 1,
      company: "Google Inc",
      position: "Senior Software Engineer",
      location: "Mountain View, CA",
      dateApplied: "2025-01-10",
      status: "interview",
      cvLink: "https://example.com/cv1.pdf",
      notes: "Applied through referral"
    },
    {
      id: 2,
      company: "Microsoft Corporation",
      position: "Product Manager",
      location: "Seattle, WA",
      dateApplied: "2025-01-08",
      status: "applied",
      cvLink: "https://example.com/cv2.pdf",
      notes: "Direct application"
    },
    {
      id: 3,
      company: "Apple Inc",
      position: "iOS Developer",
      location: "Cupertino, CA",
      dateApplied: "2025-01-05",
      status: "offer",
      cvLink: "https://example.com/cv3.pdf",
      notes: "Final round completed"
    },
    {
      id: 4,
      company: "Amazon",
      position: "Data Scientist",
      location: "Austin, TX",
      dateApplied: "2025-01-03",
      status: "rejected",
      cvLink: "https://example.com/cv4.pdf",
      notes: "Technical interview feedback received"
    },
    {
      id: 5,
      company: "Meta",
      position: "Frontend Engineer",
      location: "Menlo Park, CA",
      dateApplied: "2025-01-01",
      status: "applied",
      cvLink: "https://example.com/cv5.pdf",
      notes: "Waiting for response"
    }
  ];

  // Mock notifications data
  const mockNotifications = [
    {
      id: 1,
      title: "Interview Reminder",
      message: `You have an interview scheduled with Google Inc for the Senior Software Engineer position tomorrow at 2:00 PM. Make sure to prepare your technical presentation and review the company's recent projects.`,
      datetime: "2025-01-15T14:00:00",
      priority: "high",
      actionRequired: true,
      actionText: "View Details"
    },
    {
      id: 2,
      title: "Follow-up Required",
      message: "It\'s been 5 days since you applied to Microsoft Corporation. Consider sending a follow-up email to show your continued interest in the Product Manager position.",
      datetime: "2025-01-13T09:00:00",
      priority: "medium",
      actionRequired: true,
      actionText: "Send Follow-up"
    },
    {
      id: 3,
      title: "Application Status Update",
      message: "Your application status for the iOS Developer position at Apple Inc has been updated to \'Offer\'. Congratulations! Check your email for next steps.",
      datetime: "2025-01-12T16:30:00",
      priority: "high",
      actionRequired: false
    }
  ];

  useEffect(() => {
    setNotifications(mockNotifications);
  }, []);

  // Calculate statistics
  const totalApplications = mockJobApplications?.length;
  const appliedCount = mockJobApplications?.filter(job => job?.status === 'applied')?.length;
  const interviewCount = mockJobApplications?.filter(job => job?.status === 'interview')?.length;
  const offerCount = mockJobApplications?.filter(job => job?.status === 'offer')?.length;
  const rejectedCount = mockJobApplications?.filter(job => job?.status === 'rejected')?.length;
  const successRate = totalApplications > 0 ? Math.round(((offerCount / totalApplications) * 100)) : 0;

  // Get recent jobs (latest 5)
  const recentJobs = mockJobApplications?.sort((a, b) => new Date(b.dateApplied) - new Date(a.dateApplied))?.slice(0, 5);

  const handleDismissNotification = (notificationId) => {
    setNotifications(prev => prev?.filter(notification => notification?.id !== notificationId));
  };

  const statisticsData = [
    {
      title: "Total Applications",
      value: totalApplications,
      icon: "FileText",
      color: "primary",
      description: "All job applications",
      linkTo: "/job-applications-list",
      trend: { direction: "up", value: "+2 this week" }
    },
    {
      title: "Applied",
      value: appliedCount,
      icon: "Send",
      color: "primary",
      description: "Pending applications",
      linkTo: "/job-applications-list?status=applied"
    },
    {
      title: "Interviews",
      value: interviewCount,
      icon: "Users",
      color: "warning",
      description: "Interview scheduled",
      linkTo: "/job-applications-list?status=interview"
    },
    {
      title: "Offers",
      value: offerCount,
      icon: "CheckCircle",
      color: "success",
      description: "Job offers received",
      linkTo: "/job-applications-list?status=offer",
      trend: { direction: "up", value: "+1 this month" }
    },
    {
      title: "Rejected",
      value: rejectedCount,
      icon: "XCircle",
      color: "error",
      description: "Applications declined",
      linkTo: "/job-applications-list?status=rejected"
    },
    {
      title: "Success Rate",
      value: `${successRate}%`,
      icon: "TrendingUp",
      color: "success",
      description: "Offer to application ratio"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Welcome back, John!</h1>
                <p className="text-muted-foreground mt-1">
                  Here's an overview of your job search progress
                </p>
              </div>
              <div className="hidden sm:flex items-center space-x-3">
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                  onClick={() => console.log('Export data')}
                >
                  Export Data
                </Button>
                <Button
                  variant="default"
                  iconName="Plus"
                  iconPosition="left"
                  asChild
                >
                  <Link to="/add-job-application">
                    Add Job
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {statisticsData?.map((stat, index) => (
              <StatisticsCard
                key={index}
                title={stat?.title}
                value={stat?.value}
                icon={stat?.icon}
                color={stat?.color}
                description={stat?.description}
                linkTo={stat?.linkTo}
                trend={stat?.trend}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Jobs Section */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-foreground">Recent Applications</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ArrowRight"
                    iconPosition="right"
                    asChild
                  >
                    <Link to="/job-applications-list">
                      View All
                    </Link>
                  </Button>
                </div>

                {recentJobs?.length > 0 ? (
                  <div className="space-y-4">
                    {recentJobs?.map((job) => (
                      <RecentJobCard key={job?.id} job={job} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">No applications yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Start tracking your job applications to see them here
                    </p>
                    <Button
                      variant="default"
                      iconName="Plus"
                      iconPosition="left"
                      asChild
                    >
                      <Link to="/add-job-application">
                        Add Your First Job
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-8">
              {/* Notifications Panel */}
              <NotificationPanel 
                notifications={notifications}
                onDismiss={handleDismissNotification}
              />

              {/* Quick Actions */}
              <QuickActions />

              {/* Progress Summary */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">This Month's Progress</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Applications Sent</span>
                    <span className="text-sm font-medium text-foreground">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Interviews Scheduled</span>
                    <span className="text-sm font-medium text-foreground">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Offers Received</span>
                    <span className="text-sm font-medium text-foreground">1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Response Rate</span>
                    <span className="text-sm font-medium text-foreground">25%</span>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="BarChart3"
                    iconPosition="left"
                    fullWidth
                    asChild
                  >
                    <Link to="/analytics-dashboard">
                      View Detailed Analytics
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;