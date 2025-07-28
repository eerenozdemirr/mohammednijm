'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Basit şifre kontrolü (production'da daha güvenli olmalı)
    if (password === 'alipalastine123') {
      // Session storage'a admin durumunu kaydet
      sessionStorage.setItem('adminAuthenticated', 'true');
      router.push('/admin');
    } else {
      setError('Yanlış şifre!');
    }
    
    setIsLoading(false);
  };

  return (
    <main className="admin-container">
      <Navbar />
      
      <div className="admin-main">
        <div className="admin-card">
          <div className="text-center mb-8">
            <h1 className="admin-title">
              Admin Girişi
            </h1>
            <p className="admin-subtitle">
              Admin paneline erişmek için şifrenizi girin
            </p>
          </div>

          {error && (
            <div className="admin-message error">
              <span className="admin-message-icon">!</span>
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="admin-form-group">
              <label htmlFor="password" className="admin-label">
                Şifre
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="admin-input"
                placeholder="Şifrenizi girin..."
                required
              />
            </div>

            <div className="admin-button-container">
              <div></div> {/* Boş div for spacing */}
              <button
                type="submit"
                disabled={isLoading}
                className="admin-button"
              >
                {isLoading ? (
                  <span>
                    <span className="admin-button-icon animate-spin">...</span>
                    Kontrol ediliyor...
                  </span>
                ) : (
                  <span>
                    Giriş Yap
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
} 