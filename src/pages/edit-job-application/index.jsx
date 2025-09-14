import React from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import EditJobForm from './components/EditJobForm';
import DocumentManager from './components/DocumentManager';
import ChangeHistory from './components/ChangeHistory';

const EditJobApplication = () => {
  const [searchParams] = useSearchParams();
  const jobId = searchParams?.get('id');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          <div className="space-y-8">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Edit Job Application</h1>
                <p className="text-muted-foreground mt-2">
                  Update your job application details and manage associated documents
                </p>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Left Column - Main Form */}
              <div className="xl:col-span-2 space-y-8">
                <EditJobForm />
                <DocumentManager jobId={jobId} />
              </div>

              {/* Right Column - Change History */}
              <div className="xl:col-span-1">
                <ChangeHistory jobId={jobId} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditJobApplication;