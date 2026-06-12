import React, { useState, useEffect, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { PromptList } from './components/PromptList';
import { SaveModal } from './components/SaveModal';
import { SyncStatus } from './components/SyncStatus';
import { fetchPrompts, insertPromptIntoPage, trackUsage } from '../lib/api';
import type { Prompt } from '../types';
import { Toaster, toast } from 'sonner';
import { Loader2, Plus, Search, Moon, Sun } from 'lucide-react';
import { cn } from '../lib/utils';
import { getStorage, setStorage, STORAGE_KEYS } from '../lib/storage';

export default function App() {
  const [search, setSearch] = useState('');
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Load theme from storage
  useEffect(() => {
    getStorage<'dark' | 'light'>(STORAGE_KEYS.THEME).then((savedTheme) => {
      if (savedTheme) setTheme(savedTheme);
    });
  }, []);

  // Apply theme
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    setStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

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
      trackUsage(prompt.id).catch(console.error);
      window.close();
    } catch (err) {
      console.error('Failed to insert prompt:', err);
      navigator.clipboard.writeText(prompt.content);
      toast.success('Copied to clipboard (Page unavailable)');
    }
  }, []);

  // Handle successful save
  const handleSaved = useCallback(() => {
    toast.success('Prompt saved successfully!');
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
    <div className="flex flex-col w-[400px] h-[500px] bg-background text-foreground overflow-hidden font-sans transition-colors duration-300">
      <Toaster position="bottom-center" theme={theme} />
      
      {/* Header */}
      <div className="flex items-center justify-between p-2 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10 transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg glow-primary text-lg">
            📋
          </div>
          <h1 className="text-base font-bold tracking-tight">Prompt Copilot</h1>
        </div>
        
        <div className="flex items-center gap-2">
           <button 
            className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors duration-200"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <button 
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-500/10 hover:bg-primary-500/20 text-primary-500 transition-colors duration-200"
            onClick={() => setShowSaveModal(true)}
            title="Save new prompt"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="p-2 pb-2">
        <SearchBar 
          value={search} 
          onChange={setSearch} 
          placeholder="Search prompts..."
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-2 custom-scrollbar">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-primary-500" />
            <span className="text-sm">Loading library...</span>
          </div>
        ) : prompts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4 p-8 text-center border-2 border-dashed border-border/50 rounded-xl m-2">
            <div className="p-3 rounded-full bg-muted/50">
              <Search className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <p className="font-medium text-foreground">{search ? 'No matches found' : 'Library is empty'}</p>
              <p className="text-xs">{search ? 'Try a different keyword' : 'Start by creating your first prompt'}</p>
            </div>
            <button 
              className="px-4 py-2 text-xs font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20"
              onClick={() => setShowSaveModal(true)}
            >
              Create New Prompt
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
      <div className="flex justify-center gap-4 p-2 border-t border-border bg-muted/30 text-[10px] text-muted-foreground font-medium">
        <span className="flex items-center gap-1"><span className="px-1.5 py-0.5 rounded bg-muted border border-border">↑↓</span> Navigate</span>
        <span className="flex items-center gap-1"><span className="px-1.5 py-0.5 rounded bg-muted border border-border">↵</span> Insert</span>
        <span className="flex items-center gap-1"><span className="px-1.5 py-0.5 rounded bg-muted border border-border">Esc</span> Close</span>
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
