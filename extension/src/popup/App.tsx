import React, { useState, useEffect, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { PromptList } from './components/PromptList';
import { SaveModal } from './components/SaveModal';
import { SyncStatus } from './components/SyncStatus';
import { fetchPrompts, insertPromptIntoPage, trackUsage } from '../lib/api';
import type { Prompt } from '../types';

export default function App() {
  const [search, setSearch] = useState('');
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Fetch prompts on search change
  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPrompts(search);
        setPrompts(data.prompts || []);
        setSelectedIndex(0);
      } catch (err) {
        setError('Failed to load prompts');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 300); // Debounce

    return () => clearTimeout(timer);
  }, [search]);

  // Handle prompt insertion
  const handleInsert = useCallback(async (prompt: Prompt) => {
    try {
      await insertPromptIntoPage(prompt.content);
      // Track usage in background
      trackUsage(prompt.id).catch(console.error);
      window.close(); // Close popup after insertion
    } catch (err) {
      console.error('Failed to insert prompt:', err);
      // Copy to clipboard as fallback
      navigator.clipboard.writeText(prompt.content);
      setError('Copied to clipboard (page insertion not available)');
    }
  }, []);

  // Handle successful save
  const handleSaved = useCallback(() => {
    setSuccessMessage('Prompt saved successfully!');
    setTimeout(() => setSuccessMessage(null), 3000);
    // Refresh prompts list
    setSearch(s => s + ' ');
    setTimeout(() => setSearch(s => s.trim()), 100);
  }, []);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (showSaveModal) return; // Don't handle when modal is open
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(i => Math.min(i + 1, prompts.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && prompts[selectedIndex]) {
      e.preventDefault();
      handleInsert(prompts[selectedIndex]);
    }
  }, [prompts, selectedIndex, handleInsert, showSaveModal]);

  return (
    <div style={styles.container} onKeyDown={handleKeyDown}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>📋</div>
          <h1 style={styles.title}>Prompt Copilot</h1>
        </div>
        <button 
          style={styles.addBtn}
          onClick={() => setShowSaveModal(true)}
          title="Save new prompt"
        >
          ➕
        </button>
      </div>

      {/* Search */}
      <SearchBar 
        value={search} 
        onChange={setSearch} 
        placeholder="Search prompts..."
      />

      {/* Success Message */}
      {successMessage && (
        <div style={styles.success}>{successMessage}</div>
      )}

      {/* Error */}
      {error && (
        <div style={styles.error}>{error}</div>
      )}

      {/* Content */}
      <div style={styles.content}>
        {loading ? (
          <div style={styles.loading}>Loading...</div>
        ) : prompts.length === 0 ? (
          <div style={styles.empty}>
            <p>{search ? 'No prompts found' : 'Type to search prompts'}</p>
            <button 
              style={styles.createBtn}
              onClick={() => setShowSaveModal(true)}
            >
              ➕ Create New Prompt
            </button>
          </div>
        ) : (
          <PromptList 
            prompts={prompts} 
            selectedIndex={selectedIndex}
            onSelect={handleInsert}
            onHover={setSelectedIndex}
          />
        )}
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <span style={styles.hint}>↑↓ Navigate</span>
        <span style={styles.hint}>↵ Insert</span>
        <span style={styles.hint}>Esc Close</span>
      </div>

      <SyncStatus />

      {/* Save Modal */}
      <SaveModal 
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onSaved={handleSaved}
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    borderBottom: '1px solid #334155',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logo: {
    fontSize: '24px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#f1f5f9',
  },
  addBtn: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    border: 'none',
    borderRadius: '8px',
    padding: '6px 10px',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'transform 0.15s',
  },
  content: {
    flex: 1,
    overflow: 'auto',
    padding: '8px',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    color: '#94a3b8',
  },
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    color: '#64748b',
    textAlign: 'center',
    padding: '20px',
    gap: '12px',
  },
  createBtn: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 20px',
    color: '#fff',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
  },
  success: {
    margin: '8px 16px',
    padding: '8px 12px',
    background: 'rgba(34, 197, 94, 0.2)',
    border: '1px solid #22c55e',
    borderRadius: '6px',
    color: '#86efac',
    fontSize: '12px',
  },
  error: {
    margin: '8px 16px',
    padding: '8px 12px',
    background: 'rgba(239, 68, 68, 0.2)',
    border: '1px solid #ef4444',
    borderRadius: '6px',
    color: '#fca5a5',
    fontSize: '12px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    padding: '12px',
    borderTop: '1px solid #334155',
    background: '#0f172a',
  },
  hint: {
    fontSize: '11px',
    color: '#64748b',
  },
};
