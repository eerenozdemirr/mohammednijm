'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import { useSettings } from '@/components/SettingsProvider';

export default function CVPage() {
  const { siteName, cvTitle, cvDownloadText } = useSettings();

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="cv-container">
        <div className="cv-header">
          <h1 className="cv-title">{cvTitle}</h1>
          <a href="/api/cv?download=1" className="cv-download-link">
            {cvDownloadText}
          </a>
        </div>

        <div className="cv-content">
          {/* PDF Preview Section */}
          <div className="cv-preview-section">
            <div className="cv-pdf-container">
              <iframe
                src="/api/cv"
                className="cv-pdf-viewer"
                title={`${siteName} CV`}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
