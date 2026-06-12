/**
 * Floating Panel - Injected into AI websites
 * Draggable and dockable to screen edges
 */

// Panel state
let panel: HTMLElement | null = null;
let fab: HTMLElement | null = null;
let isDragging = false;
let isDraggingFAB = false;
let dragOffset = { x: 0, y: 0 };
let isDockedLeft = false;
let isDockedRight = false;

// Panel dimensions
const PANEL_WIDTH = 402;
const PANEL_HEIGHT = 543;
const DOCK_THRESHOLD = 50;

/**
 * Create and show the floating panel
 */
export function showFloatingPanel(): void {
  if (panel) {
    if (panel.style.display === 'none') {
      panel.style.display = 'block';
      if (fab) fab.style.opacity = '0.3'; // Dim FAB when panel is open
    }
    return;
  }
  
  createPanel();
  if (fab) fab.style.opacity = '0.3';
}

/**
 * Hide the floating panel
 */
export function hideFloatingPanel(): void {
  if (panel) {
    panel.style.display = 'none';
    if (fab) fab.style.opacity = '1'; // Show FAB clearly when panel is closed
  }
}

/**
 * Toggle the floating panel
 */
export function toggleFloatingPanel(): void {
  if (panel && panel.style.display !== 'none') {
    hideFloatingPanel();
  } else {
    showFloatingPanel();
  }
}

/**
 * Create the FAB (Floating Action Button)
 */
export function createFAB(): void {
  if (fab) return;

  // Inject animations
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes fab-pulse {
      0% { box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.4); }
      70% { box-shadow: 0 0 0 10px rgba(14, 165, 233, 0); }
      100% { box-shadow: 0 0 0 0 rgba(14, 165, 233, 0); }
    }
    @keyframes fab-float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
      100% { transform: translateY(0px); }
    }
  `;
  document.head.appendChild(style);

  fab = document.createElement('div');
  fab.id = 'prompt-copilot-fab';
  // Use a Sparkles icon for "AI/Magic" feel
  fab.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: white;">
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962l6.135-1.583A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0l1.581 6.135a2 2 0 0 0 1.437 1.437l6.135 1.583a.5.5 0 0 1 0 .962l-6.135 1.582c-.75.193-1.244.688-1.437 1.437L12.5 21.5a.5.5 0 0 1-.963 0l-1.582-6.135zM20 3v4M22 5h-4M4 17v2M5 18H3"/>
    </svg>
  `;
  
  Object.assign(fab.style, {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '40px',
    height: '40px',
    borderRadius: '20px', // Perfect circle
    background: '#0ea5e9', // Sky 500
    boxShadow: '0 4px 12px -2px rgba(14, 165, 233, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.1)', // Tighter shadow
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: '2147483646',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    userSelect: 'none',
    animation: 'fab-float 3s ease-in-out infinite',
  });

  document.body.appendChild(fab);

  // Click to toggle
  let startTime = 0;
  fab.addEventListener('mousedown', (e) => {
    startTime = Date.now();
    isDraggingFAB = true;
    const rect = fab!.getBoundingClientRect();
    dragOffset.x = e.clientX - rect.left;
    dragOffset.y = e.clientY - rect.top;
    
    fab!.style.transition = 'none';
    fab!.style.animation = 'none';
    fab!.style.transform = 'scale(0.9)'; // Deeper press
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDraggingFAB || !fab) return;
    
    let x = e.clientX - dragOffset.x;
    let y = e.clientY - dragOffset.y;
    
    // Bounds check
    x = Math.max(10, Math.min(window.innerWidth - 50, x));
    y = Math.max(10, Math.min(window.innerHeight - 50, y));
    
    fab.style.left = x + 'px';
    fab.style.top = y + 'px';
    fab.style.right = 'auto';
    fab.style.bottom = 'auto';
  });

  document.addEventListener('mouseup', () => {
    if (!isDraggingFAB || !fab) return;
    isDraggingFAB = false;
    fab.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    fab.style.animation = 'fab-float 3s ease-in-out infinite'; // Resume floating
    fab.style.transform = 'scale(1)';
    
    // If it was a short click (not a drag), toggle panel
    if (Date.now() - startTime < 200) {
      toggleFloatingPanel();
    }
  });

  // Hover effect
  fab.addEventListener('mouseenter', () => {
    if (!isDraggingFAB) {
      fab!.style.transform = 'scale(1.1) translateY(-2px)';
      fab!.style.boxShadow = '0 12px 20px -4px rgba(14, 165, 233, 0.6), 0 8px 12px -4px rgba(0, 0, 0, 0.2)';
    }
  });
  fab.addEventListener('mouseleave', () => {
    if (!isDraggingFAB) {
      fab!.style.transform = 'scale(1)';
      fab!.style.boxShadow = '0 8px 16px -4px rgba(14, 165, 233, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.1)';
    }
  });
}

/**
 * Create the panel element
 */
function createPanel(): void {
  // Load saved position
  const savedPosition = loadPosition();
  
  // Create panel container
  panel = document.createElement('div');
  panel.id = 'prompt-copilot-panel';
  panel.innerHTML = getPanelHTML();
  
  // Apply styles
  Object.assign(panel.style, {
    position: 'fixed',
    top: savedPosition.y + 'px',
    left: savedPosition.x + 'px',
    width: PANEL_WIDTH + 'px',
    height: PANEL_HEIGHT + 'px',
    zIndex: '2147483647',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    border: '1px solid #334155',
    display: 'block',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  });
  
  document.body.appendChild(panel);
  
  // Set up event listeners
  setupDragListeners();
  setupPanelEvents();
  
  // Load iframe with popup
  const iframe = panel.querySelector('#prompt-copilot-iframe') as HTMLIFrameElement;
  if (iframe) {
    iframe.src = chrome.runtime.getURL('popup/index.html');
  }
}

/**
 * Get panel HTML template
 */
function getPanelHTML(): string {
  return `
    <div id="prompt-copilot-header" style="
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
      cursor: grab;
      user-select: none;
      border-bottom: 1px solid #334155;
    ">
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 16px;">📋</span>
        <span style="color: #f1f5f9; font-size: 13px; font-weight: 600;">Prompt Copilot</span>
      </div>
      <div style="display: flex; gap: 4px;">
        <button id="prompt-copilot-dock-left" title="Dock Left" style="
          background: transparent;
          border: 1px solid #334155;
          border-radius: 4px;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px 6px;
          font-size: 10px;
        ">◀</button>
        <button id="prompt-copilot-dock-right" title="Dock Right" style="
          background: transparent;
          border: 1px solid #334155;
          border-radius: 4px;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px 6px;
          font-size: 10px;
        ">▶</button>
        <button id="prompt-copilot-close" title="Close" style="
          background: transparent;
          border: 1px solid #334155;
          border-radius: 4px;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px 8px;
          font-size: 12px;
        ">✕</button>
      </div>
    </div>
    <iframe id="prompt-copilot-iframe" style="
      width: 100%;
      height: calc(100% - 40px);
      border: none;
      background: #0f172a;
    "></iframe>
  `;
}

/**
 * Set up drag event listeners
 */
function setupDragListeners(): void {
  if (!panel) return;
  
  const header = panel.querySelector('#prompt-copilot-header') as HTMLElement;
  if (!header) return;
  
  header.addEventListener('mousedown', startDrag);
  document.addEventListener('mousemove', drag);
  document.addEventListener('mouseup', stopDrag);
}

/**
 * Start dragging
 */
function startDrag(e: MouseEvent): void {
  if (!panel) return;
  
  // Don't drag if clicking buttons
  if ((e.target as HTMLElement).tagName === 'BUTTON') return;
  
  isDragging = true;
  isDockedLeft = false;
  isDockedRight = false;
  
  const rect = panel.getBoundingClientRect();
  dragOffset.x = e.clientX - rect.left;
  dragOffset.y = e.clientY - rect.top;
  
  panel.style.transition = 'none';
  (panel.querySelector('#prompt-copilot-header') as HTMLElement).style.cursor = 'grabbing';
}

/**
 * Drag the panel
 */
function drag(e: MouseEvent): void {
  if (!isDragging || !panel) return;
  
  e.preventDefault();
  
  let newX = e.clientX - dragOffset.x;
  let newY = e.clientY - dragOffset.y;
  
  // Keep within viewport
  newX = Math.max(0, Math.min(window.innerWidth - PANEL_WIDTH, newX));
  newY = Math.max(0, Math.min(window.innerHeight - PANEL_HEIGHT, newY));
  
  panel.style.left = newX + 'px';
  panel.style.top = newY + 'px';
  
  // Visual feedback for docking zones
  if (newX < DOCK_THRESHOLD) {
    panel.style.opacity = '0.8';
    panel.style.borderLeft = '3px solid #3b82f6';
  } else if (newX > window.innerWidth - PANEL_WIDTH - DOCK_THRESHOLD) {
    panel.style.opacity = '0.8';
    panel.style.borderRight = '3px solid #3b82f6';
  } else {
    panel.style.opacity = '1';
    panel.style.border = '1px solid #334155';
  }
}

/**
 * Stop dragging and check for docking
 */
function stopDrag(): void {
  if (!isDragging || !panel) return;
  
  isDragging = false;
  (panel.querySelector('#prompt-copilot-header') as HTMLElement).style.cursor = 'grab';
  
  const rect = panel.getBoundingClientRect();
  panel.style.transition = 'all 0.2s ease';
  
  // Dock to left edge
  if (rect.left < DOCK_THRESHOLD) {
    dockLeft();
  }
  // Dock to right edge
  else if (rect.left > window.innerWidth - PANEL_WIDTH - DOCK_THRESHOLD) {
    dockRight();
  } else {
    panel.style.opacity = '1';
    panel.style.border = '1px solid #334155';
    savePosition(rect.left, rect.top);
  }
}

/**
 * Dock panel to left edge
 */
function dockLeft(): void {
  if (!panel) return;
  
  isDockedLeft = true;
  panel.style.left = '0px';
  panel.style.top = '0px';
  panel.style.height = '100vh';
  panel.style.borderRadius = '0 12px 12px 0';
  panel.style.opacity = '1';
  panel.style.border = '1px solid #334155';
  panel.style.borderLeft = 'none';
  
  savePosition(0, 0, 'left');
}

/**
 * Dock panel to right edge
 */
function dockRight(): void {
  if (!panel) return;
  
  isDockedRight = true;
  panel.style.left = (window.innerWidth - PANEL_WIDTH) + 'px';
  panel.style.top = '0px';
  panel.style.height = '100vh';
  panel.style.borderRadius = '12px 0 0 12px';
  panel.style.opacity = '1';
  panel.style.border = '1px solid #334155';
  panel.style.borderRight = 'none';
  
  savePosition(window.innerWidth - PANEL_WIDTH, 0, 'right');
}

/**
 * Undock panel
 */
function undock(): void {
  if (!panel) return;
  
  isDockedLeft = false;
  isDockedRight = false;
  
  panel.style.height = PANEL_HEIGHT + 'px';
  panel.style.borderRadius = '12px';
  panel.style.border = '1px solid #334155';
}

/**
 * Set up panel button events
 */
function setupPanelEvents(): void {
  if (!panel) return;
  
  // Close button
  const closeBtn = panel.querySelector('#prompt-copilot-close');
  closeBtn?.addEventListener('click', hideFloatingPanel);
  
  // Dock left button
  const dockLeftBtn = panel.querySelector('#prompt-copilot-dock-left');
  dockLeftBtn?.addEventListener('click', () => {
    if (isDockedLeft) {
      undock();
    } else {
      dockLeft();
    }
  });
  
  // Dock right button
  const dockRightBtn = panel.querySelector('#prompt-copilot-dock-right');
  dockRightBtn?.addEventListener('click', () => {
    if (isDockedRight) {
      undock();
    } else {
      dockRight();
    }
  });
}

/**
 * Save panel position to storage
 */
function savePosition(x: number, y: number, docked?: 'left' | 'right'): void {
  chrome.storage.local.set({
    'panel_position': { x, y, docked }
  });
}

/**
 * Load panel position from storage
 */
function loadPosition(): { x: number; y: number } {
  // Default position - center right
  const defaultX = window.innerWidth - PANEL_WIDTH - 20;
  const defaultY = (window.innerHeight - PANEL_HEIGHT) / 2;
  
  // Note: This is synchronous fallback, async loading handled separately
  return { x: defaultX, y: defaultY };
}

// Listen for keyboard shortcut from background
chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'TOGGLE_PANEL') {
    toggleFloatingPanel();
  }
});
