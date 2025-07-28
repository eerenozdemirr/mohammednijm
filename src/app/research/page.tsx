'use client';

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';

interface ResearchItem {
  _id: string;
  title: string;
  content: string;
  order: number;
}

export default function ResearchPage() {
  const [researchItems, setResearchItems] = useState<ResearchItem[]>([]);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [typingText, setTypingText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    fetchResearchItems();
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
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

  const handleItemClick = (itemId: string, content: string) => {
    // Clear any existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    if (openItem === itemId) {
      // Aynı item'a tıklandıysa kapat
      setOpenItem(null);
      setTypingText('');
      setIsTyping(false);
    } else {
      // Yeni item'a tıklandıysa aç
      setOpenItem(itemId);
      setTypingText('');
      setIsTyping(true);
      
      // Daktilo efekti - daha hızlı
      let index = 0;
      const typeWriter = () => {
        if (index < content.length) {
          setTypingText(content.substring(0, index + 1));
          index++;
          typingTimeoutRef.current = setTimeout(typeWriter, 15); // 30ms → 15ms (2x hızlı)
        } else {
          setIsTyping(false);
        }
      };
      typeWriter();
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
          <h1 className="research-title">Research</h1>
          <p className="research-subtitle">
            My research areas and studies
          </p>
        </div>

        <div className="research-list">
          {researchItems.map((item, index) => (
            <div key={item._id} className="research-item">
              <button
                onClick={() => handleItemClick(item._id, item.content)}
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
                    {isTyping ? (
                      <span className="typing-text">
                        {typingText}
                        <span className="typing-cursor">|</span>
                      </span>
                    ) : (
                      <span>{item.content}</span>
                    )}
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