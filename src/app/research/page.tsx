'use client';

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import { useSettings } from '@/components/SettingsProvider';

interface ResearchItem {
  _id: string;
  title: string;
  content: string;
  order: number;
}

export default function ResearchPage() {
  const { researchTitle, researchSubtitle } = useSettings();
  const [researchItems, setResearchItems] = useState<ResearchItem[]>([]);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchResearchItems();
  }, []);

  const fetchResearchItems = async () => {
    try {
      const response = await fetch('/api/research');
      const data = await response.json();
      setResearchItems(data);
    } catch (error) {
      console.error('Error fetching research items:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleItemClick = (itemId: string) => {
    if (openItem === itemId) {
      // Aynı item'a tıklandıysa kapat
      setOpenItem(null);
    } else {
      // Yeni item'a tıklandıysa aç
      setOpenItem(itemId);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin text-4xl mb-4">...</div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="research-container">
        <div className="research-header">
          <h1 className="research-title">{researchTitle}</h1>
          {researchSubtitle && (
            <p className="research-subtitle">
              {researchSubtitle}
            </p>
          )}
        </div>

        <div className="research-list">
          {researchItems.map((item, index) => (
            <div key={item._id} className="research-item">
              <button
                onClick={() => handleItemClick(item._id)}
                className="research-item-header"
              >
                <span className="research-item-title">
                  {item.title}
                </span>
                <span className="research-item-icon">
                  {openItem === item._id ? '−' : '+'}
                </span>
              </button>
              
              {openItem === item._id && (
                <div className="research-item-content open">
                  <div className="research-item-text">
                    {item.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {researchItems.length === 0 && (
          <div className="research-empty">
            <p className="research-empty-text">
              No research items added yet.
            </p>
          </div>
        )}
      </div>
    </main>
  );
} 