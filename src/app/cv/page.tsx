'use client';

import React from 'react';
import Navbar from '@/components/Navbar';

export default function CVPage() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Mohammed Nijim.pdf';
    link.download = 'Mohammed_Nijim_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="cv-container">
        <div className="cv-header">
          <h1 className="cv-title">CV</h1>
          <button
            onClick={handleDownload}
            className="cv-download-link"
          >
            Download CV
          </button>
        </div>

        <div className="cv-content">
          {/* PDF Preview Section */}
          <div className="cv-preview-section">
            <div className="cv-pdf-container">
              <iframe
                src="/Mohammed Nijim.pdf"
                className="cv-pdf-viewer"
                title="Mohammed Nijim CV"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
} 