'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface ResearchItem {
  _id: string;
  title: string;
  content: string;
  order: number;
}

interface SortableResearchItemProps {
  item: ResearchItem;
  index: number;
  onEdit: (item: ResearchItem) => void;
  onDelete: (id: string) => void;
  isEditing: boolean;
}

export default function SortableResearchItem({
  item,
  index,
  onEdit,
  onDelete,
  isEditing
}: SortableResearchItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`sortable-research-item ${isDragging ? 'dragging' : ''}`}
    >
      {/* Drag Handle */}
      <div 
        className="drag-handle"
        {...attributes}
        {...listeners}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M7 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 14a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM17 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM17 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM17 14a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/>
        </svg>
      </div>

      {/* Content */}
      <div className="sortable-item-content">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-semibold">Research {index + 1}</h4>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(item)}
              className="admin-button-small"
              disabled={isEditing}
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(item._id)}
              className="admin-button-small delete"
              disabled={isEditing}
            >
              Delete
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-600 mb-2">{item.title}</p>
        <p className="text-sm">{item.content.substring(0, 100)}...</p>
      </div>
    </div>
  );
}
