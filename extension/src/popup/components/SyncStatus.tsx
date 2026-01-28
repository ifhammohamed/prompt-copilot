import React, { useEffect, useState } from 'react';
import { getStorage, STORAGE_KEYS } from '../../lib/storage';

export function SyncStatus() {
  const [lastSync, setLastSync] = useState<number | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    // Load last sync time
    const loadLastSync = async () => {
      const time = await getStorage<number>(STORAGE_KEYS.LAST_SYNC);
      setLastSync(time);
    };

    loadLastSync();

    // Listen for storage changes (updates from background sync)
    const handleStorageChange = (changes: { [key: string]: chrome.storage.StorageChange }) => {
      if (changes[STORAGE_KEYS.LAST_SYNC]) {
        setLastSync(changes[STORAGE_KEYS.LAST_SYNC].newValue);
        setIsSyncing(false);
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    // Network status listeners
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleManualSync = () => {
    setIsSyncing(true);
    chrome.runtime.sendMessage({ type: 'PERFORM_SYNC' });
  };

  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="flex items-center justify-between border-t border-border bg-muted/30 px-4 py-2 text-[10px] backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full shadow-sm ${isOffline ? 'bg-destructive shadow-destructive/50' : 'bg-green-500 shadow-green-500/50'}`} />
        <span className="text-muted-foreground font-medium">
          {isOffline ? 'Offline Mode' : lastSync ? `Last synced: ${getTimeAgo(lastSync)}` : 'Wait for sync...'}
        </span>
      </div>
      <button 
        onClick={handleManualSync}
        disabled={isSyncing || isOffline}
        className={`text-muted-foreground hover:text-primary transition-colors ${isSyncing ? 'animate-spin' : ''}`}
        title="Sync now"
      >
        {isSyncing ? '⌛' : '🔄'}
      </button>
    </div>
  );
}
