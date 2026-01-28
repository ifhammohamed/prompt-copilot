import React from 'react';
import type { Prompt } from '../../types';

interface PromptItemProps {
  prompt: Prompt;
  isSelected: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
}

export function PromptItem({ prompt, isSelected, onClick, onMouseEnter }: PromptItemProps) {
  return (
    <div
      style={{
        ...styles.item,
        ...(isSelected ? styles.selected : {}),
      }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
    >
      <div style={styles.header}>
        <span style={styles.icon}>{prompt.category?.icon || '📝'}</span>
        <span style={styles.title}>{prompt.title}</span>
      </div>
      <p style={styles.preview}>
        {prompt.content.slice(0, 100)}
        {prompt.content.length > 100 ? '...' : ''}
      </p>
      {prompt.category && (
        <span style={{
          ...styles.category,
          backgroundColor: prompt.category.color ? `${prompt.category.color}20` : '#3b82f620',
          color: prompt.category.color || '#3b82f6',
        }}>
          {prompt.category.name}
        </span>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  item: {
    padding: '12px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background 0.15s',
    background: 'transparent',
  },
  selected: {
    background: '#334155',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '4px',
  },
  icon: {
    fontSize: '14px',
  },
  title: {
    fontSize: '14px',
    fontWeight: 500,
    color: '#f1f5f9',
  },
  preview: {
    fontSize: '12px',
    color: '#94a3b8',
    lineHeight: 1.4,
    margin: '4px 0',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  category: {
    display: 'inline-block',
    fontSize: '10px',
    padding: '2px 6px',
    borderRadius: '4px',
    marginTop: '4px',
  },
};
