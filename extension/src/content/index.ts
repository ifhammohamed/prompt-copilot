/**
 * Content Script - Entry point
 * Runs on ChatGPT, Claude, Gemini, and Perplexity pages
 */

import { detectInputField, insertTextIntoField } from './inserter';
import { showFloatingPanel, hideFloatingPanel, toggleFloatingPanel, createFAB } from './floatingPanel';
import type { Message } from '../types';

console.log('[Prompt Copilot] Content script loaded');

// Initialize FAB on load
createFAB();

// Listen for messages from popup or background
chrome.runtime.onMessage.addListener((message: Message, _sender, sendResponse) => {
  console.log('[Prompt Copilot] Message received:', message.type);
  
  if (message.type === 'INSERT_PROMPT') {
    const content = (message.payload as { content: string })?.content;
    
    if (!content) {
      sendResponse({ success: false, error: 'No content provided' });
      return true;
    }

    try {
      const inputField = detectInputField();
      
      if (!inputField) {
        sendResponse({ success: false, error: 'No input field found on this page' });
        return true;
      }

      insertTextIntoField(inputField, content);
      sendResponse({ success: true });
    } catch (error) {
      console.error('[Prompt Copilot] Insertion error:', error);
      sendResponse({ success: false, error: String(error) });
    }

    return true; // Required for async response
  }
  
  if (message.type === 'TOGGLE_PANEL') {
    toggleFloatingPanel();
    sendResponse({ success: true });
    return true;
  }
  
  if (message.type === 'SHOW_PANEL') {
    showFloatingPanel();
    sendResponse({ success: true });
    return true;
  }
  
  if (message.type === 'HIDE_PANEL') {
    hideFloatingPanel();
    sendResponse({ success: true });
    return true;
  }

  return false;
});

// Add keyboard listener for Alt+Shift+Q
document.addEventListener('keydown', (e) => {
  if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'q') {
    e.preventDefault();
    toggleFloatingPanel();
  }
});

// Optional: Add visual indicator when extension is active
function addActiveIndicator() {
  const indicator = document.createElement('div');
  indicator.id = 'prompt-copilot-indicator';
  indicator.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 8px;
    height: 8px;
    background: #22c55e;
    border-radius: 50%;
    z-index: 999999;
    opacity: 0.6;
    pointer-events: none;
  `;
  document.body.appendChild(indicator);
  
  // Remove after 2 seconds
  setTimeout(() => indicator.remove(), 2000);
}

// Show indicator briefly on load
addActiveIndicator();
