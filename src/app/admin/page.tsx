'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSettings } from '@/components/SettingsProvider';
import { FONT_OPTIONS, SiteSettingsData } from '@/lib/settings-defaults';
import Navbar from '@/components/Navbar';
import SortableResearchItem from '@/components/SortableResearchItem';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  restrictToVerticalAxis,
  restrictToParentElement,
} from '@dnd-kit/modifiers';

interface BioData {
  _id: string;
  content: string;
  researchFocus: string;
  updatedAt: string;
}

interface CvMeta {
  uploaded: boolean;
  fileName?: string;
  size?: number;
  updatedAt?: string;
}

interface ResearchItem {
  _id: string;
  title: string;
  content: string;
  order: number;
}

type FieldType = 'text' | 'url' | 'email' | 'textarea' | 'font';
const settingsGroups: {
  title: string;
  fields: [keyof SiteSettingsData, string, string, FieldType, string][];
}[] = [
  {
    title: 'General',
    fields: [
      ['siteName', 'Name', 'Shown in the navigation bar, browser tab and when the link is shared.', 'text', 'Mohammed Nijim'],
      ['siteDescription', 'Share description', 'Short text shown under the name when the link is shared and in search results (max 300).', 'textarea', 'Personal website of...'],
      ['fontFamily', 'Site font', '', 'font', ''],
    ],
  },
  {
    title: 'Social links (leave empty to hide)',
    fields: [
      ['linkedin', 'LinkedIn link', 'Full profile link, e.g. https://www.linkedin.com/in/...', 'url', 'https://www.linkedin.com/in/...'],
      ['twitter', 'X (Twitter) link', '', 'url', 'https://x.com/...'],
      ['instagram', 'Instagram link', '', 'url', 'https://www.instagram.com/...'],
      ['email', 'Email', '', 'email', 'name@example.com'],
    ],
  },
  {
    title: 'Page texts',
    fields: [
      ['navAbout', 'Menu: first link', '', 'text', 'About'],
      ['navResearch', 'Menu: research link', '', 'text', 'Research'],
      ['navCv', 'Menu: CV link', '', 'text', 'CV'],
      ['navContact', 'Menu: contact link', '', 'text', 'Contact'],
      ['researchFocusTitle', 'Home page: research focus heading', '', 'text', 'Research Focus'],
      ['researchTitle', 'Research page: title', '', 'text', 'Research'],
      ['researchSubtitle', 'Research page: subtitle', '', 'text', 'My research areas and studies'],
      ['cvTitle', 'CV page: title', '', 'text', 'CV'],
      ['cvDownloadText', 'CV page: download button', '', 'text', 'Download CV'],
      ['contactTitle', 'Contact page: title', '', 'text', 'Contact'],
    ],
  },
];

export default function AdminPage() {
  const [bioData, setBioData] = useState<BioData | null>(null);
  const [content, setContent] = useState('');
  const [researchFocus, setResearchFocus] = useState('');
  const [researchItems, setResearchItems] = useState<ResearchItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'bio' | 'research' | 'researchItems' | 'settings' | 'photo' | 'cv'>('bio');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [newResearchTitle, setNewResearchTitle] = useState('');
  const [newResearchContent, setNewResearchContent] = useState('');
  const [editingResearch, setEditingResearch] = useState<ResearchItem | null>(null);
  const currentSettings = useSettings();
  const [settingsForm, setSettingsForm] = useState<SiteSettingsData>(currentSettings);
  const [cvMeta, setCvMeta] = useState<CvMeta | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [photoUrl, setPhotoUrl] = useState(currentSettings.photoUrl);
  const router = useRouter();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Authentication kontrolü
  useEffect(() => {
    const checkAuth = () => {
      const authStatus = sessionStorage.getItem('adminAuthenticated');
      if (authStatus === 'true') {
        setIsAuthenticated(true);
      } else {
        router.push('/admin/login');
      }
      setIsCheckingAuth(false);
    };

    checkAuth();
  }, [router]);

  // Bio verilerini yükle
  useEffect(() => {
    if (isAuthenticated) {
      fetchBio();
      fetchResearchItems();
      fetchCvMeta();
    }
  }, [isAuthenticated]);

  const fetchBio = async () => {
    try {
      const response = await fetch('/api/bio');
      const data = await response.json();
      setBioData(data);
      setContent(data.content || '');
      setResearchFocus(data.researchFocus || '');
    } catch (error) {
      console.error('Error fetching bio:', error);
      setMessage('Error loading bio data');
    }
  };

  const fetchResearchItems = async () => {
    try {
      const response = await fetch('/api/research');
      const data = await response.json();
      setResearchItems(data);
    } catch (error) {
      console.error('Error fetching research items:', error);
      setMessage('Error loading research items');
    }
  };

  const fetchCvMeta = async () => {
    try {
      const response = await fetch('/api/cv?meta=1');
      setCvMeta(await response.json());
    } catch (error) {
      console.error('Error fetching CV info:', error);
    }
  };

  // Sunucu oturumu düştüyse tekrar girişe yönlendir
  const handleUnauthorized = () => {
    sessionStorage.removeItem('adminAuthenticated');
    router.push('/admin/login');
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm),
      });

      if (response.status === 401) return handleUnauthorized();
      const data = await response.json();

      if (response.ok) {
        setSettingsForm(data);
        setMessage('Site settings updated successfully!');
      } else {
        setMessage(data.error || 'Error updating site settings');
      }
    } catch (error) {
      console.error('Error updating settings:', error);
      setMessage('Error updating site settings');
    } finally {
      setIsLoading(false);
    }
  };

  // Büyük fotoğrafları yüklemeden önce küçült (hem hız hem paylaşım önizlemesi için)
  const compressImage = (file: File): Promise<Blob> =>
    new Promise((resolve, reject) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        const maxSide = 1600;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(objectUrl);
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('compress failed'))), 'image/jpeg', 0.85);
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not read image'));
      };
      img.src = objectUrl;
    });

  const handlePhotoSelect = (file: File | null) => {
    setPhotoFile(file);
    setPhotoPreview(file ? URL.createObjectURL(file) : '');
  };

  const handleUploadPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoFile) {
      setMessage('Please choose an image first');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const blob = await compressImage(photoFile);
      const formData = new FormData();
      formData.append('file', blob, 'photo.jpg');

      const response = await fetch('/api/photo', { method: 'POST', body: formData });

      if (response.status === 401) return handleUnauthorized();
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        const settings = await (await fetch('/api/settings')).json();
        setPhotoUrl(settings.photoUrl);
        handlePhotoSelect(null);
        setMessage('Photo updated successfully!');
      } else {
        setMessage(data.error || 'Error uploading photo');
      }
    } catch (error) {
      console.error('Error uploading photo:', error);
      setMessage('Error uploading photo');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPhoto = async () => {
    if (!confirm('Go back to the original photo?')) return;
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/photo', { method: 'DELETE' });
      if (response.status === 401) return handleUnauthorized();
      if (response.ok) {
        const settings = await (await fetch('/api/settings')).json();
        setPhotoUrl(settings.photoUrl);
        setMessage('Photo reset successfully!');
      } else {
        setMessage('Error resetting photo');
      }
    } catch (error) {
      console.error('Error resetting photo:', error);
      setMessage('Error resetting photo');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadCv = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cvFile) {
      setMessage('Please choose a PDF file first');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('file', cvFile);

      const response = await fetch('/api/cv', { method: 'POST', body: formData });

      if (response.status === 401) return handleUnauthorized();
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setCvMeta(data);
        setCvFile(null);
        setMessage('CV uploaded successfully!');
      } else {
        setMessage(data.error || 'Error uploading CV');
      }
    } catch (error) {
      console.error('Error uploading CV:', error);
      setMessage('Error uploading CV');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const updateData = activeTab === 'bio' ? { content } : { researchFocus };
      
      const response = await fetch('/api/bio', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      if (response.status === 401) return handleUnauthorized();

      if (response.ok) {
        const updatedBio = await response.json();
        setBioData(updatedBio);
        setMessage(`${activeTab === 'bio' ? 'Bio' : 'Research Focus'} updated successfully!`);
      } else {
        setMessage(`Error updating ${activeTab === 'bio' ? 'Bio' : 'Research Focus'}`);
      }
    } catch (error) {
      console.error('Error updating bio:', error);
      setMessage(`Error updating ${activeTab === 'bio' ? 'Bio' : 'Research Focus'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResearchTitle || !newResearchContent) {
      setMessage('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newResearchTitle,
          content: newResearchContent,
          order: researchItems.length,
        }),
      });

      if (response.status === 401) return handleUnauthorized();

      if (response.ok) {
        const newResearch = await response.json();
        setResearchItems([...researchItems, newResearch]);
        setNewResearchTitle('');
        setNewResearchContent('');
        setMessage('Research item added successfully!');
      } else {
        setMessage('Error adding research item');
      }
    } catch (error) {
      console.error('Error adding research item:', error);
      setMessage('Error adding research item');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingResearch) return;

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/research', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          _id: editingResearch._id,
          title: editingResearch.title,
          content: editingResearch.content,
          order: editingResearch.order,
        }),
      });

      if (response.status === 401) return handleUnauthorized();

      if (response.ok) {
        const updatedResearch = await response.json();
        setResearchItems(researchItems.map(item => 
          item._id === updatedResearch._id ? updatedResearch : item
        ));
        setEditingResearch(null);
        setMessage('Research item updated successfully!');
      } else {
        setMessage('Error updating research item');
      }
    } catch (error) {
      console.error('Error updating research item:', error);
      setMessage('Error updating research item');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteResearch = async (id: string) => {
    if (!confirm('Are you sure you want to delete this research item?')) return;

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch(`/api/research?id=${id}`, {
        method: 'DELETE',
      });

      if (response.status === 401) return handleUnauthorized();

      if (response.ok) {
        setResearchItems(researchItems.filter(item => item._id !== id));
        setMessage('Research item deleted successfully!');
      } else {
        setMessage('Error deleting research item');
      }
    } catch (error) {
      console.error('Error deleting research item:', error);
      setMessage('Error deleting research item');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' }).catch(() => {});
    sessionStorage.removeItem('adminAuthenticated');
    router.push('/admin/login');
  };

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = researchItems.findIndex(item => item._id === active.id);
      const newIndex = researchItems.findIndex(item => item._id === over.id);

      const newItems = arrayMove(researchItems, oldIndex, newIndex);
      
      // Update order values
      const updatedItems = newItems.map((item, index) => ({
        ...item,
        order: index
      }));

      // Optimistically update UI
      setResearchItems(updatedItems);

      // Update database
      try {
        const orderUpdates = updatedItems.map(item => ({
          _id: item._id,
          order: item.order
        }));

        const response = await fetch('/api/research', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(orderUpdates),
        });

        if (response.status === 401) {
          setResearchItems(researchItems);
          return handleUnauthorized();
        }

        if (response.ok) {
          const updatedData = await response.json();
          setResearchItems(updatedData);
          setMessage('Research items order updated successfully!');
        } else {
          // Revert optimistic update
          setResearchItems(researchItems);
          setMessage('Error updating order');
        }
      } catch (error) {
        console.error('Error updating order:', error);
        // Revert optimistic update
        setResearchItems(researchItems);
        setMessage('Error updating order');
      }
    }
  };

  // Loading durumu
  if (isCheckingAuth) {
    return (
      <main className="admin-container">
        <Navbar />
        <div className="admin-main">
          <div className="admin-card">
            <div className="text-center">
              <div className="animate-spin text-4xl mb-4">...</div>
              <p className="admin-subtitle">Checking...</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Authentication yoksa loading göster
  if (!isAuthenticated) {
    return null;
  }

  return (
    <main className="admin-container">
      <Navbar />
      
      <div className="admin-main">
        <div className="admin-card">
          <div className="mb-8">
            <div className="admin-header">
              <h1 className="admin-title">
                Admin Dashboard
              </h1>
              <button
                onClick={handleLogout}
                className="admin-logout-button"
              >
                Logout
              </button>
            </div>
            <p className="admin-subtitle">
              Manage your website content from here.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="admin-tabs">
            <button
              onClick={() => setActiveTab('bio')}
              className={`admin-tab ${activeTab === 'bio' ? 'active' : ''}`}
            >
              Main Bio
            </button>
            <button
              onClick={() => setActiveTab('research')}
              className={`admin-tab ${activeTab === 'research' ? 'active' : ''}`}
            >
              Research Focus
            </button>
            <button
              onClick={() => setActiveTab('researchItems')}
              className={`admin-tab ${activeTab === 'researchItems' ? 'active' : ''}`}
            >
              Research Items
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`admin-tab ${activeTab === 'settings' ? 'active' : ''}`}
            >
              Site Settings
            </button>
            <button
              onClick={() => setActiveTab('photo')}
              className={`admin-tab ${activeTab === 'photo' ? 'active' : ''}`}
            >
              Photo
            </button>
            <button
              onClick={() => setActiveTab('cv')}
              className={`admin-tab ${activeTab === 'cv' ? 'active' : ''}`}
            >
              CV
            </button>
          </div>

          {message && (
            <div className={`admin-message ${message.includes('successfully') ? 'success' : 'error'}`}>
              <span className="admin-message-icon">
                {message.includes('successfully') ? '✓' : '!'}
              </span>
              <span className="font-medium">{message}</span>
            </div>
          )}

          {/* Bio Tab */}
          {activeTab === 'bio' && (
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="admin-form-group">
                <label htmlFor="content" className="admin-label">
                  Bio Content
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={20}
                  className="admin-textarea"
                  placeholder="Write your bio content here..."
                />
              </div>

              <div className="admin-button-container">
                <div className="admin-timestamp">
                  {bioData && (
                    <span>
                      Last updated: {new Date(bioData.updatedAt).toLocaleString('en-US')}
                    </span>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="admin-button"
                >
                  {isLoading ? (
                    <span>
                      <span className="admin-button-icon animate-spin">...</span>
                      Updating...
                    </span>
                  ) : (
                    <span>
                      Update
                    </span>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Research Focus Tab */}
          {activeTab === 'research' && (
            <div className="admin-form">
              <div className="admin-form-group">
                <label className="admin-label">
                  Research Focus Items
                  <span className="admin-label-help">Add research focus items one by one. Each item will appear as a bullet point.</span>
                </label>
                
                {/* Research Focus Items List */}
                <div className="research-focus-list">
                  {researchFocus && researchFocus.split('\n\n').filter(item => item.trim()).length > 0 ? researchFocus.split('\n\n').filter(item => item.trim()).map((item, index) => (
                    <div key={index} className="research-focus-item">
                      <div className="research-focus-bullet">•</div>
                      <div className="research-focus-content">
                        <textarea
                          value={item}
                          onChange={(e) => {
                            const items = researchFocus.split('\n\n').filter(i => i.trim());
                            items[index] = e.target.value;
                            setResearchFocus(items.join('\n\n'));
                          }}
                          rows={3}
                          className="research-focus-textarea"
                          placeholder="Enter research focus item..."
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const items = researchFocus.split('\n\n').filter(i => i.trim());
                            items.splice(index, 1);
                            setResearchFocus(items.join('\n\n'));
                          }}
                          className="research-focus-delete"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  )) : null}
                  
                  {/* Add New Item Button */}
                  <button
                    type="button"
                    onClick={() => {
                      const items = researchFocus ? researchFocus.split('\n\n').filter(i => i.trim()) : [];
                      items.push('New research focus item...');
                      setResearchFocus(items.join('\n\n'));
                    }}
                    className="research-focus-add"
                  >
                    + Add Research Focus Item
                  </button>
                </div>

                {/* Preview */}
                <div className="research-focus-preview">
                  <h4 className="admin-preview-title">Preview:</h4>
                  <ul className="hero-research-list">
                    {researchFocus && researchFocus.split('\n\n').filter(item => item.trim()).length > 0 ? (
                      researchFocus.split('\n\n').filter(item => item.trim()).map((item, index) => (
                        <li key={index} className="hero-research-item">
                          <span className="hero-research-bullet"></span>
                          <span className="hero-research-text">{item}</span>
                        </li>
                      ))
                    ) : (
                      <li className="hero-research-item">
                        <span className="hero-research-bullet"></span>
                        <span className="hero-research-text">No items added yet...</span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              <div className="admin-button-container">
                <div className="admin-timestamp">
                  {bioData && (
                    <span>
                      Last updated: {new Date(bioData.updatedAt).toLocaleString('en-US')}
                    </span>
                  )}
                </div>
                
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="admin-button"
                  type="button"
                >
                  {isLoading ? (
                    <span>
                      <span className="admin-button-icon animate-spin">...</span>
                      Updating...
                    </span>
                  ) : (
                    <span>
                      Update Research Focus
                    </span>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Research Items Tab */}
          {activeTab === 'researchItems' && (
            <div className="admin-form">
              {/* Add New Research */}
              <div className="admin-form-group">
                <h3 className="admin-label mb-4">Add New Research Item</h3>
                <form onSubmit={handleAddResearch}>
                  <div className="mb-4">
                    <label className="admin-label">Title</label>
                    <input
                      type="text"
                      value={newResearchTitle}
                      onChange={(e) => setNewResearchTitle(e.target.value)}
                      className="admin-input"
                      placeholder="Research title..."
                    />
                  </div>
                  <div className="mb-4">
                    <label className="admin-label">Content</label>
                    <textarea
                      value={newResearchContent}
                      onChange={(e) => setNewResearchContent(e.target.value)}
                      rows={10}
                      className="admin-textarea"
                      placeholder="Research content..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="admin-button"
                  >
                    {isLoading ? 'Adding...' : 'Add Research'}
                  </button>
                </form>
              </div>

              {/* Existing Research Items */}
              <div className="admin-form-group">
                <h3 className="admin-label mb-4">
                  Existing Research Items 
                  <span className="text-sm font-normal text-gray-500 ml-2">
                    (Drag to reorder)
                  </span>
                </h3>
                
                {editingResearch ? (
                  // Editing mode - show form
                  <div className="research-item-admin">
                    <form onSubmit={handleUpdateResearch}>
                      <div className="mb-4">
                        <label className="admin-label">Title</label>
                        <input
                          type="text"
                          value={editingResearch.title}
                          onChange={(e) => setEditingResearch({...editingResearch, title: e.target.value})}
                          className="admin-input"
                        />
                      </div>
                      <div className="mb-4">
                        <label className="admin-label">Content</label>
                        <textarea
                          value={editingResearch.content}
                          onChange={(e) => setEditingResearch({...editingResearch, content: e.target.value})}
                          rows={8}
                          className="admin-textarea"
                        />
                      </div>
                                              <div className="admin-button-group">
                        <button type="submit" className="admin-button">
                          Save
                        </button>
                        <button 
                          type="button" 
                          onClick={() => setEditingResearch(null)}
                          className="admin-button-secondary"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  // Normal mode - show sortable list
                  <DndContext 
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                    modifiers={[restrictToVerticalAxis, restrictToParentElement]}
                  >
                    <SortableContext 
                      items={researchItems.map(item => item._id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="sortable-list">
                        {researchItems.map((item, index) => (
                          <SortableResearchItem
                            key={item._id}
                            item={item}
                            index={index}
                            onEdit={setEditingResearch}
                            onDelete={handleDeleteResearch}
                            isEditing={!!editingResearch}
                          />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                )}
              </div>
            </div>
          )}

          {/* Site Settings Tab */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="admin-form">
              {settingsGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="admin-label mb-4">{group.title}</h3>
                  {group.fields.map(([key, label, help, type, placeholder]) => (
                    <div className="admin-form-group" key={key}>
                      <label htmlFor={key} className="admin-label">
                        {label}
                        {help && <span className="admin-label-help">{help}</span>}
                      </label>
                      {type === 'textarea' ? (
                        <textarea
                          id={key}
                          value={settingsForm[key]}
                          onChange={(e) => setSettingsForm({ ...settingsForm, [key]: e.target.value })}
                          rows={3}
                          maxLength={300}
                          className="admin-textarea"
                          placeholder={placeholder}
                        />
                      ) : type === 'font' ? (
                        <>
                          <select
                            id={key}
                            value={settingsForm[key]}
                            onChange={(e) => setSettingsForm({ ...settingsForm, [key]: e.target.value })}
                            className="admin-input"
                          >
                            {FONT_OPTIONS.map((font) => (
                              <option key={font.id} value={font.id}>{font.label}</option>
                            ))}
                          </select>
                          <p className="admin-subtitle" style={{ fontFamily: FONT_OPTIONS.find((f) => f.id === settingsForm[key])?.css, marginTop: '0.75rem' }}>
                            The quick brown fox jumps over the lazy dog. 0123456789
                          </p>
                        </>
                      ) : (
                        <input
                          id={key}
                          type={type}
                          value={settingsForm[key]}
                          onChange={(e) => setSettingsForm({ ...settingsForm, [key]: e.target.value })}
                          className="admin-input"
                          placeholder={placeholder}
                          required={key === 'siteName'}
                        />
                      )}
                    </div>
                  ))}
                </div>
              ))}

              <div className="admin-button-container">
                <div className="admin-timestamp">
                  <span>Share preview (WhatsApp, etc.) can take a while to refresh on the other side.</span>
                </div>
                <button type="submit" disabled={isLoading} className="admin-button">
                  {isLoading ? 'Saving...' : 'Save Settings'}
                </button>
              </div>
            </form>
          )}

          {/* Photo Tab */}
          {activeTab === 'photo' && (
            <form onSubmit={handleUploadPhoto} className="admin-form">
              <div className="admin-form-group">
                <label className="admin-label">
                  Home page photo
                  <span className="admin-label-help">Also used as the preview image when the link is shared (WhatsApp, X, LinkedIn...).</span>
                </label>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoPreview || photoUrl}
                  alt="Current photo"
                  style={{ maxWidth: '16rem', width: '100%', borderRadius: '0.75rem', marginBottom: '1rem' }}
                />
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => handlePhotoSelect(e.target.files?.[0] || null)}
                  className="admin-input"
                />
              </div>

              <div className="admin-button-container">
                <button type="button" onClick={handleResetPhoto} disabled={isLoading} className="admin-button-secondary">
                  Use original photo
                </button>
                <button type="submit" disabled={isLoading || !photoFile} className="admin-button">
                  {isLoading ? 'Uploading...' : 'Upload Photo'}
                </button>
              </div>
            </form>
          )}

          {/* CV Tab */}
          {activeTab === 'cv' && (
            <form onSubmit={handleUploadCv} className="admin-form">
              <div className="admin-form-group">
                <label htmlFor="cvFile" className="admin-label">
                  Upload new CV
                  <span className="admin-label-help">PDF only, max 4 MB. The new file replaces the current CV immediately.</span>
                </label>
                <input
                  id="cvFile"
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                  className="admin-input"
                />
              </div>

              <div className="admin-button-container">
                <div className="admin-timestamp">
                  {cvMeta?.uploaded ? (
                    <span>
                      Current: {cvMeta.fileName} ({Math.round((cvMeta.size || 0) / 1024)} KB), uploaded {cvMeta.updatedAt ? new Date(cvMeta.updatedAt).toLocaleString('en-US') : ''}
                    </span>
                  ) : (
                    <span>No CV uploaded from admin yet (the original file is shown)</span>
                  )}
                  {' · '}
                  <a href="/cv" target="_blank" rel="noopener noreferrer">View CV page</a>
                </div>
                <button type="submit" disabled={isLoading || !cvFile} className="admin-button">
                  {isLoading ? 'Uploading...' : 'Upload CV'}
                </button>
              </div>
            </form>
          )}

          {/* Preview Section */}
          {(activeTab === 'bio' || activeTab === 'research') && (
            <div className="admin-preview">
              <h3 className="admin-preview-title">
                Preview
              </h3>
              <div className="admin-preview-content">
                {activeTab === 'bio' ? content : researchFocus}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
} 