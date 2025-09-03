'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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

interface ResearchItem {
  _id: string;
  title: string;
  content: string;
  order: number;
}

export default function AdminPage() {
  const [bioData, setBioData] = useState<BioData | null>(null);
  const [content, setContent] = useState('');
  const [researchFocus, setResearchFocus] = useState('');
  const [researchItems, setResearchItems] = useState<ResearchItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'bio' | 'research' | 'researchItems'>('bio');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [newResearchTitle, setNewResearchTitle] = useState('');
  const [newResearchContent, setNewResearchContent] = useState('');
  const [editingResearch, setEditingResearch] = useState<ResearchItem | null>(null);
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

  const handleLogout = () => {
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

          {/* Preview Section */}
          {activeTab !== 'researchItems' && (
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