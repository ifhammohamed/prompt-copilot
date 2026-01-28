/**
 * AI Website Input Field Detection and Text Insertion
 */

// Selectors for different AI platforms
const AI_SELECTORS = {
  // ChatGPT (chat.openai.com / chatgpt.com)
  chatgpt: [
    '#prompt-textarea',
    'textarea[data-id="root"]',
    'div[contenteditable="true"][data-placeholder]',
  ],
  
  // Claude (claude.ai)
  claude: [
    'div.ProseMirror[contenteditable="true"]',
    'div[contenteditable="true"][data-placeholder]',
  ],
  
  // Gemini (gemini.google.com)
  gemini: [
    'div.ql-editor[contenteditable="true"]',
    'div[contenteditable="true"][aria-label*="prompt"]',
    'rich-textarea div[contenteditable="true"]',
  ],
  
  // Perplexity (perplexity.ai)
  perplexity: [
    'textarea[placeholder*="Ask"]',
    'textarea[placeholder*="ask"]',
    'div[contenteditable="true"]',
    'textarea',
  ],
  
  // Generic fallbacks
  generic: [
    'textarea',
    'div[contenteditable="true"]',
    '[role="textbox"]',
  ],
};

/**
 * Detect the current AI platform
 */
function detectPlatform(): keyof typeof AI_SELECTORS {
  const hostname = window.location.hostname;
  
  if (hostname.includes('openai.com') || hostname.includes('chatgpt.com')) {
    return 'chatgpt';
  }
  if (hostname.includes('claude.ai')) {
    return 'claude';
  }
  if (hostname.includes('gemini.google.com')) {
    return 'gemini';
  }
  if (hostname.includes('perplexity.ai')) {
    return 'perplexity';
  }
  
  return 'generic';
}

/**
 * Detect the input field on the current page
 */
export function detectInputField(): HTMLElement | null {
  const platform = detectPlatform();
  const selectors = AI_SELECTORS[platform];
  
  // Try platform-specific selectors first
  for (const selector of selectors) {
    const element = document.querySelector<HTMLElement>(selector);
    if (element && isVisible(element)) {
      console.log(`[Prompt Copilot] Found input using selector: ${selector}`);
      return element;
    }
  }
  
  // Try generic fallbacks
  for (const selector of AI_SELECTORS.generic) {
    const element = document.querySelector<HTMLElement>(selector);
    if (element && isVisible(element)) {
      console.log(`[Prompt Copilot] Found input using generic selector: ${selector}`);
      return element;
    }
  }
  
  console.warn('[Prompt Copilot] No input field detected');
  return null;
}

/**
 * Check if element is visible
 */
function isVisible(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  const style = window.getComputedStyle(element);
  
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    style.display !== 'none' &&
    style.visibility !== 'hidden' &&
    style.opacity !== '0'
  );
}

/**
 * Insert text into the detected input field
 */
export function insertTextIntoField(field: HTMLElement, text: string): void {
  // Focus the field first
  field.focus();
  
  // Handle textarea
  if (field instanceof HTMLTextAreaElement) {
    insertIntoTextarea(field, text);
    return;
  }
  
  // Handle contenteditable div
  if (field.getAttribute('contenteditable') === 'true') {
    insertIntoContentEditable(field, text);
    return;
  }
  
  // Fallback: try both methods
  try {
    insertIntoContentEditable(field, text);
  } catch {
    console.warn('[Prompt Copilot] ContentEditable insertion failed, trying fallback');
    field.textContent = text;
  }
}

/**
 * Insert text into a textarea
 */
function insertIntoTextarea(textarea: HTMLTextAreaElement, text: string): void {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const before = textarea.value.substring(0, start);
  const after = textarea.value.substring(end);
  
  textarea.value = before + text + after;
  textarea.selectionStart = textarea.selectionEnd = start + text.length;
  
  // Trigger input event for React
  const event = new Event('input', { bubbles: true, cancelable: true });
  textarea.dispatchEvent(event);
  
  // For ChatGPT specifically
  const changeEvent = new Event('change', { bubbles: true });
  textarea.dispatchEvent(changeEvent);
}

/**
 * Insert text into a contenteditable div
 */
function insertIntoContentEditable(element: HTMLElement, text: string): void {
  // Clear existing content and insert new text
  element.innerHTML = '';
  
  // Create a paragraph with the text
  const p = document.createElement('p');
  p.textContent = text;
  element.appendChild(p);
  
  // Move cursor to end
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(element);
  range.collapse(false);
  selection?.removeAllRanges();
  selection?.addRange(range);
  
  // Trigger input event
  const event = new InputEvent('input', {
    bubbles: true,
    cancelable: true,
    inputType: 'insertText',
    data: text,
  });
  element.dispatchEvent(event);
}
