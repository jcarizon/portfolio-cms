'use client';

import { useState, useCallback } from 'react';
import { Loader2 } from 'lucide-react';
import { ProtectedRoute } from '@/features/admin/components/protected-route';
import { AdminLayout } from '@/features/admin/components/admin-layout';
import { AboutForm } from '@/features/admin/components/about-form';
import { AboutPreview } from '@/features/admin/components/about-preview';
import { useAbout } from '@/features/admin/hooks/use-about';
import type { AboutParagraph } from '@/shared/types';

function AboutPageContent() {
  const { about, isLoading, isSaving, error, updateAbout } = useAbout();
  const [previewParagraphs, setPreviewParagraphs] = useState<AboutParagraph[]>([]);

  const handlePreviewChange = useCallback((paragraphs: AboutParagraph[]) => {
    setPreviewParagraphs(paragraphs);
  }, []);

  const handleSubmit = async (paragraphs: AboutParagraph[]) => {
    await updateAbout({ content: paragraphs });
  };

  if (isLoading) {
    return (
      <AdminLayout title="About Section" description="Edit your about section content">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  if (error || !about) {
    return (
      <AdminLayout title="About Section" description="Edit your about section content">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <p className="text-red-600 mb-4">{error || 'Failed to load about data'}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-primary"
          >
            Try Again
          </button>
        </div>
      </AdminLayout>
    );
  }

  // Use preview paragraphs if available, otherwise use saved data
  const displayParagraphs =
    previewParagraphs.length > 0 ? previewParagraphs : about.content;

  return (
    <AdminLayout
      title="About Section"
      description="Edit your bio and introduction paragraphs"
    >
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Form Column */}
        <div>
          <AboutForm
            paragraphs={about.content}
            isSaving={isSaving}
            onSubmit={handleSubmit}
            onPreviewChange={handlePreviewChange}
          />
        </div>

        {/* Preview Column */}
        <div className="xl:sticky xl:top-24 xl:self-start">
          <AboutPreview paragraphs={displayParagraphs} />
        </div>
      </div>
    </AdminLayout>
  );
}

export default function AboutAdminPage() {
  return (
    <ProtectedRoute>
      <AboutPageContent />
    </ProtectedRoute>
  );
}