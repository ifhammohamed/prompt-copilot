import { fetchPrompts, fetchCategories, savePrompt, trackUsage } from '../lib/api';
import { setStorage, STORAGE_KEYS } from '../lib/storage';
import { popQueue } from '../lib/queue';

const SYNC_ALARM_NAME = 'prompt-copilot-sync-alarm';
const SYNC_INTERVAL_MINUTES = 15;

/**
 * Initialize the sync engine
 */
export function initSyncEngine(): void {
  console.log('[Prompt Copilot] Initializing sync engine...');

  // Set up periodic alarm
  chrome.alarms.create(SYNC_ALARM_NAME, {
    periodInMinutes: SYNC_INTERVAL_MINUTES,
  });

  // Listen for alarm
  chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === SYNC_ALARM_NAME) {
      performSync();
    }
  });

  // Perform initial sync
  performSync();
}

/**
 * Process any pending offline actions
 */
async function processOfflineQueue(): Promise<void> {
  const queue = await popQueue();
  if (queue.length === 0) return;

  console.log(`[Prompt Copilot] Processing ${queue.length} offline actions...`);

  for (const action of queue) {
    try {
      switch (action.type) {
        case 'SAVE_PROMPT':
          await savePrompt(action.payload);
          break;
        case 'TRACK_USAGE':
          await trackUsage(action.payload);
          break;
        // Other types to be added as features are implemented
      }
    } catch (error) {
      console.error(`[Prompt Copilot] Failed to process action ${action.id}:`, error);
      // Optional: re-queue if it's a transient error
    }
  }
}

/**
 * Perform a full data sync
 */
export async function performSync(): Promise<void> {
  console.log('[Prompt Copilot] Syncing data...');
  
  try {
    // 1. Process offline queue
    await processOfflineQueue();

    // 2. Refresh Prompts and Categories
    const [prompts, categories] = await Promise.all([
      fetchPrompts(),
      fetchCategories()
    ]);

    // Update last sync time
    await setStorage(STORAGE_KEYS.LAST_SYNC, Date.now());
    
    console.log('[Prompt Copilot] Sync complete');
  } catch (error) {
    console.error('[Prompt Copilot] Sync failed:', error);
  }
}
