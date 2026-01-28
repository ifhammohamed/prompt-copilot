import type { PromptsResponse } from '../types';
import { getStorage, setStorage, STORAGE_KEYS } from './storage';

const API_BASE = process.env.API_URL || 'http://localhost:3000';

/**
 * Fetch prompts from the web dashboard API with caching
 */
export async function fetchPrompts(search: string = ''): Promise<PromptsResponse> {
  const params = new URLSearchParams();
  if (search) {
    params.set('search', search);
  }
  params.set('limit', '20');

  const url = `${API_BASE}/api/prompts?${params.toString()}`;
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for auth
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Not authenticated. Please sign in on the web dashboard.');
      }
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Cache the results if no search query
    if (!search) {
      await setStorage(STORAGE_KEYS.CACHED_PROMPTS, data);
    }
    
    return data;
  } catch (error) {
    console.error('Failed to fetch prompts:', error);
    
    // Fallback to cache if offline and no search
    if (!search) {
      const cached = await getStorage<PromptsResponse>(STORAGE_KEYS.CACHED_PROMPTS);
      if (cached) {
        console.log('[Prompt Copilot] Using cached prompts');
        return cached;
      }
    }
    
    throw error;
  }
}

/**
 * Send message to content script to insert prompt
 */
export async function insertPromptIntoPage(content: string): Promise<void> {
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (!tab?.id) {
        reject(new Error('No active tab found'));
        return;
      }

      chrome.tabs.sendMessage(
        tab.id,
        { type: 'INSERT_PROMPT', payload: { content } },
        (response) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
            return;
          }
          if (response?.success) {
            resolve();
          } else {
            reject(new Error(response?.error || 'Insertion failed'));
          }
        }
      );
    });
  });
}

/**
 * Get authentication status from the web dashboard
 */
export async function getAuthStatus(): Promise<{ authenticated: boolean; user?: unknown }> {
  try {
    const response = await fetch(`${API_BASE}/api/auth/session`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      return { authenticated: false };
    }
    
    const data = await response.json();
    return {
      authenticated: !!data?.user,
      user: data?.user,
    };
  } catch {
    return { authenticated: false };
  }
}

import { queueAction } from './queue';

/**
 * Save a new prompt to the dashboard
 */
export async function savePrompt(prompt: {
  title: string;
  content: string;
  categoryId?: string;
  description?: string;
}): Promise<void> {
  // If offline, queue the action
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    await queueAction('SAVE_PROMPT', prompt);
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/api/prompts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(prompt),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `Failed to save: ${response.status}`);
    }
  } catch (err) {
    console.error('Save failed, queuing offline:', err);
    await queueAction('SAVE_PROMPT', prompt);
  }
}

/**
 * Fetch categories from the dashboard with caching
 */
export async function fetchCategories(): Promise<Array<{ id: string; name: string; icon?: string; color?: string }>> {
  try {
    const response = await fetch(`${API_BASE}/api/categories`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const data = await response.json();
    await setStorage(STORAGE_KEYS.CACHED_CATEGORIES, data);
    return data;
  } catch (err) {
    const cached = await getStorage<any[]>(STORAGE_KEYS.CACHED_CATEGORIES);
    if (cached) {
      console.log('[Prompt Copilot] Using cached categories');
      return cached;
    }
    return [];
  }
}

/**
 * Increment usage count for a prompt
 */
export async function trackUsage(promptId: string): Promise<void> {
  // If offline, queue the action
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    await queueAction('TRACK_USAGE', promptId);
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/api/prompts/${promptId}/use`, {
      method: "POST",
      credentials: "include",
    });
    
    if (!response.ok) throw new Error('API Error');
  } catch (err) {
    console.error("Failed to track usage, queuing offline:", err);
    await queueAction('TRACK_USAGE', promptId);
  }
}
