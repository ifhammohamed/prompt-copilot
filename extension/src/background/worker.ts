/**
 * Background Service Worker
 * Handles extension lifecycle and cross-script communication
 */

import { initSyncEngine, performSync } from './sync';

console.log('[Prompt Copilot] Background worker started');

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  console.log('[Prompt Copilot] Extension installed:', details.reason);
  
  if (details.reason === 'install') {
    // Open onboarding page on first install
    chrome.tabs.create({
      url: 'http://localhost:3000/auth/login?from=extension',
    });
  }

  // Trigger sync on install/update
  performSync();
});

// Initialize sync engine
initSyncEngine();

// Handle keyboard shortcut
chrome.commands.onCommand.addListener(async (command) => {
  console.log('[Prompt Copilot] Command received:', command);
  
  if (command === '_execute_action') {
    // Send toggle message to content script
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const tab = tabs[0];
    
    if (tab?.id) {
      try {
        await chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_PANEL' });
      } catch (error) {
        // Content script not loaded, open popup instead
        console.log('[Prompt Copilot] Content script not available, using default popup');
      }
    }
  }
});

// Handle messages from popup or content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('[Prompt Copilot] Message received:', message, 'from:', sender);
  
  if (message.type === 'GET_AUTH_STATUS') {
    // Check authentication status
    checkAuthStatus().then(sendResponse);
    return true; // Required for async response
  }
  
  if (message.type === 'OPEN_FLOATING_PANEL') {
    // Open floating panel on active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (tab?.id) {
        chrome.tabs.sendMessage(tab.id, { type: 'SHOW_PANEL' });
      }
    });
    return false;
  }

  if (message.type === 'PERFORM_SYNC') {
    performSync();
    return false;
  }
  
  return false;
});

// Handle clicks on the extension icon in context where popup isn't available
chrome.action.onClicked.addListener(async (tab) => {
  console.log('[Prompt Copilot] Icon clicked on tab:', tab.id);
  
  // Try to toggle floating panel
  if (tab.id) {
    try {
      await chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_PANEL' });
    } catch {
      // Content script not loaded
      console.log('[Prompt Copilot] Content script not available');
    }
  }
});

/**
 * Check authentication status with the web dashboard
 */
async function checkAuthStatus(): Promise<{ authenticated: boolean; user?: unknown }> {
  try {
    const response = await fetch('http://localhost:3000/api/auth/session', {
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
  } catch (error) {
    console.error('[Prompt Copilot] Auth check failed:', error);
    return { authenticated: false };
  }
}

// Keep service worker alive (workaround for MV3 limitations)
const keepAlive = () => setInterval(chrome.runtime.getPlatformInfo, 20e3);
chrome.runtime.onStartup.addListener(keepAlive);
keepAlive();
