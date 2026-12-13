'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import { useSettings } from '@/components/SettingsProvider';

export default function ContactPage() {
  const settings = useSettings();
  const shorten = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  const contactLinks = [
    { name: 'Email', url: `mailto:${settings.email}`, displayText: settings.email },
    { name: 'Twitter', url: settings.twitter, displayText: shorten(settings.twitter) },
    { name: 'LinkedIn', url: settings.linkedin, displayText: shorten(settings.linkedin) },
  ].filter((link) => link.url && link.displayText);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="contact-container">
        <div className="contact-header">
          <h1 className="contact-title">{settings.contactTitle}</h1>
        </div>

        <div className="contact-content">
          <div className="contact-list">
            {contactLinks.map((link, index) => (
              <div key={index} className="contact-item">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-icon-link"
                >
                  {link.name === 'Email' && (
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/>
                      <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"/>
                    </svg>
                  )}
                  {link.name === 'Twitter' && (
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  )}
                  {link.name === 'LinkedIn' && (
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  )}
                </a>
                <div className="contact-text">
                  <span className="contact-name">{link.name}</span>
                  <span className="contact-url">{link.displayText}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
} 