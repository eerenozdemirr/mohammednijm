'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import Link from 'next/link';
import { useSettings } from '@/components/SettingsProvider';

interface BioData {
  content: string;
  researchFocus: string;
}

export default function Home() {
  const settings = useSettings();
  const [bioData, setBioData] = useState<BioData>({ content: '', researchFocus: '' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchBioData();
  }, []);

  const fetchBioData = async () => {
    try {
      const response = await fetch('/api/bio');
      if (!response.ok) {
        throw new Error('Failed to fetch bio data');
      }
      const data = await response.json();
      setBioData(data);
    } catch (error) {
      console.error('Error fetching bio data:', error);
      setBioData({ content: '', researchFocus: '' });
    } finally {
      setIsLoading(false);
    }
  };

  // Bio içeriğini paragraflara böl
  const paragraphs = bioData.content ? bioData.content.split('\n\n').filter(p => p.trim()) : [];
  
  // Research focus içeriğini paragraflara böl
  const researchItems = bioData.researchFocus ? bioData.researchFocus.split('\n\n').filter(p => p.trim()) : [];

  if (isLoading) {
    return (
      <main className="min-h-screen bg-cream">
        <Navbar />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">
            Loading content<span className="loading-dots">...</span>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-grid">
            {/* Sol taraf - Bio */}
            <div className="hero-bio">
              <div className="hero-bio-content">
                <div className="hero-bio-text">
                  {paragraphs.length > 0 ? (
                    paragraphs.map((paragraph, index) => (
                      <p key={index} className="hero-text">
                        {paragraph}
                      </p>
                    ))
                  ) : (
                    <p className="hero-text hero-placeholder">
                      Bio content will appear here once updated from admin panel.
                    </p>
                  )}
                </div>
              </div>
              
              <div className="hero-research-section">
                <h3 className="hero-research-title">
                  {settings.researchFocusTitle}
                </h3>
                {researchItems.length > 0 ? (
                  <ul className="hero-research-list">
                    {researchItems.map((item, index) => (
                      <li key={index} className="hero-research-item">
                        <span className="hero-research-bullet"></span>
                        <span className="hero-research-text">{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="hero-text hero-placeholder">
                    Research focus content will appear here once updated from admin panel.
                  </p>
                )}
              </div>
            </div>
            
            {/* Sağ taraf - Görsel */}
            <div className="hero-image-container">
              <div className="hero-image">
                <Image
                  src={settings.photoUrl}
                  alt={settings.siteName}
                  width={450}
                  height={600}
                  className="object-cover w-full h-full"
                  priority
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="social-section">
        <div className="social-icons">
          {/* Instagram */}
          {settings.instagram && <Link href={settings.instagram} target="_blank" rel="noopener noreferrer">
            <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </Link>}
          
          {/* X (Twitter) */}
          {settings.twitter && <Link href={settings.twitter} target="_blank" rel="noopener noreferrer">
            <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </Link>}
          
          {/* LinkedIn */}
          {settings.linkedin && <Link href={settings.linkedin} target="_blank" rel="noopener noreferrer">
            <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </Link>}
          
          {/* Email */}
          {settings.email && <Link href={`mailto:${settings.email}`}>
            <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/>
              <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"/>
            </svg>
          </Link>}
        </div>
      </section>
    </main>
  );
}
