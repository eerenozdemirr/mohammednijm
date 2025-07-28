import React from 'react';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import Link from 'next/link';

// Bio verilerini getiren fonksiyon
async function getBioData() {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/bio`, {
      cache: 'no-store'
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch bio data');
    }
    
    return response.json();
  } catch (error) {
    console.error('Error fetching bio data:', error);
    // Varsayılan bio içeriği
    return {
      content: `I am a PhD candidate in Sociology at Carleton University, with research interests in Palestine-Israel, genocide studies, political economy, and settler colonialism. I anticipate completing my dissertation by the end of 2025. My work focuses on the ongoing genocide in the Gaza Strip and the role of Israeli settler violence in transforming Palestinian society.

My dissertation, titled Relational Sociology: Genocide and Settler Colonialism in Gaza, draws on in-depth interviews with genocide survivors from Gaza. It examines settler violence through the lenses of relational sociology and Indigenous epistemologies, particularly oral histories, to both analyze the nature of destruction and explore possibilities for justice and co-resistance.

The empirical chapters investigate:
• The social destruction caused by genocide, using the theoretical frameworks of Norbert Elias, Martin Shaw, and Christopher Powell.
• The use of forced displacement, starvation, and mass killing as key techniques of genocidal warfare.
• Acts of Palestinian resistance, including the vital role of women in sustaining public Sumud (steadfastness).

The final chapter explores how relational sociology can offer tools to reimagine alternative futures, grounded in solidarity and shared struggle with other Indigenous communities globally.

I have published an article based on this theoretical approach in Critical Sociology, and previously published in the International Journal of Human Rights, alongside co-authored pieces and others currently under review.`,
      researchFocus: `The social destruction caused by genocide, using the theoretical frameworks of Norbert Elias, Martin Shaw, and Christopher Powell.

The use of forced displacement, starvation, and mass killing as key techniques of genocidal warfare.

Acts of Palestinian resistance, including the vital role of women in sustaining public Sumud (steadfastness).

How relational sociology can offer tools to reimagine alternative futures, grounded in solidarity and shared struggle with other Indigenous communities globally.`
    };
  }
}

export default async function Home() {
  const bioData = await getBioData();
  
  // Bio içeriğini paragraflara böl
  const paragraphs = bioData.content.split('\n\n').filter(p => p.trim());
  
  // Research focus içeriğini paragraflara böl
  const researchItems = bioData.researchFocus.split('\n\n').filter(p => p.trim());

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
                <div className="space-y-6 text-black-custom leading-relaxed">
                  {paragraphs.map((paragraph, index) => (
                    <p key={index} className="hero-text">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              
              <div className="space-y-6 mt-8">
                <h3 className="hero-research-title">
                  Research Focus
                </h3>
                <ul className="hero-research-list">
                  {researchItems.map((item, index) => (
                    <li key={index} className="hero-research-item">
                      <span className="hero-research-bullet"></span>
                      <span className="hero-research-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Sağ taraf - Görsel */}
            <div className="hero-image-container">
              <div className="hero-image">
                <Image
                  src="/mohammed.jpeg"
                  alt="Mohammed Nijim"
                  width={450}
                  height={600}
                  className="object-cover w-full h-full"
                  priority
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
          <Link href="https://www.instagram.com/halabi_star/" target="_blank" rel="noopener noreferrer">
            <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </Link>
          
          {/* X (Twitter) */}
          <Link href="https://x.com/MohammedNijim8" target="_blank" rel="noopener noreferrer">
            <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </Link>
          
          {/* LinkedIn */}
          <Link href="https://www.linkedin.com/in/mohammed-nijim-543b99bb/" target="_blank" rel="noopener noreferrer">
            <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </Link>
          
          {/* Email */}
          <Link href="mailto:mohammednijim@cmail.carleton.ca">
            <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/>
              <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"/>
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
