# UI/UX Design Specifications
## Prompt Copilot

**Document Version**: 1.0  
**Last Updated**: January 26, 2026  
**Status**: Complete & Ready for Implementation  

---

## Table of Contents

1. [Design Principles](#design-principles)
2. [Design Tokens](#design-tokens)
3. [Animation Specifications](#animation-specifications)
4. [Component Library](#component-library)
5. [Page Layouts](#page-layouts)
6. [User Flows](#user-flows)
7. [Accessibility Guidelines](#accessibility-guidelines)
8. [Responsive Design](#responsive-design)

---

## Design Principles

### 1. Premium & Modern
- Glass morphism effects with subtle blur
- Gradient accents for visual interest
- Subtle shadows for depth
- Clean, minimalist aesthetic
- Premium typography and spacing

**Implementation**: Use gradient overlays, backdrop blur effects, and careful shadow hierarchy.

---

### 2. Animated & Alive
- Smooth transitions on all interactions
- Micro-interactions for feedback
- Entrance/exit animations
- Spring physics for natural motion
- Loading states with skeletal animation

**Implementation**: Framer Motion for animations, smooth easing curves, <200ms transitions.

---

### 3. Customizable
- Multiple theme options
- Dark/light mode toggle
- Custom colors per category
- Resizable components
- Keyboard shortcuts customizable

**Implementation**: CSS variables for theming, localStorage for preferences, theme provider context.

---

### 4. Accessible
- WCAG 2.1 AA compliant
- High contrast ratios (4.5:1+)
- Keyboard navigation support
- Screen reader friendly
- Focus indicators visible

**Implementation**: Semantic HTML, ARIA labels, focus management, color contrast testing.

---

### 5. Consistent
- Unified design language across platforms
- Consistent iconography
- Standard spacing scale
- Predictable interactions
- Clear visual hierarchy

**Implementation**: Design tokens, component library, consistent patterns.

---

## Design Tokens

### 2.1 Color System

#### Primary Palette
```css
:root {
  /* Indigo Primary */
  --color-primary-50: #eef2ff;
  --color-primary-100: #e0e7ff;
  --color-primary-200: #c7d2fe;
  --color-primary-300: #a5b4fc;
  --color-primary-400: #818cf8;
  --color-primary-500: #6366f1;  /* Primary */
  --color-primary-600: #4f46e5;
  --color-primary-700: #4338ca;
  --color-primary-800: #3730a3;
  --color-primary-900: #312e81;
}
```

#### Accent Colors
```css
:root {
  /* Pink Accent */
  --color-accent-400: #f472b6;
  --color-accent-500: #ec4899;  /* Accent */
  --color-accent-600: #db2777;
  
  /* Success */
  --color-success: #22c55e;
  
  /* Warning */
  --color-warning: #f59e0b;
  
  /* Error */
  --color-error: #ef4444;
  
  /* Info */
  --color-info: #3b82f6;
}
```

#### Dark Theme
```css
:root[data-theme="dark"] {
  --color-bg-primary: #0a0a0f;
  --color-bg-secondary: #12121a;
  --color-bg-tertiary: #1a1a24;
  --color-surface: rgba(255, 255, 255, 0.03);
  --color-surface-hover: rgba(255, 255, 255, 0.05);
  --color-border: rgba(255, 255, 255, 0.08);
  --color-border-hover: rgba(255, 255, 255, 0.12);
  --color-text-primary: #f4f4f5;
  --color-text-secondary: #a1a1aa;
  --color-text-muted: #71717a;
}
```

#### Light Theme
```css
:root[data-theme="light"] {
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f4f4f5;
  --color-bg-tertiary: #e4e4e7;
  --color-surface: rgba(0, 0, 0, 0.02);
  --color-surface-hover: rgba(0, 0, 0, 0.04);
  --color-border: rgba(0, 0, 0, 0.08);
  --color-border-hover: rgba(0, 0, 0, 0.12);
  --color-text-primary: #18181b;
  --color-text-secondary: #52525b;
  --color-text-muted: #a1a1aa;
}
```

#### Category Colors (for visual coding)
```css
:root {
  --color-category-blue: #3b82f6;
  --color-category-green: #10b981;
  --color-category-purple: #8b5cf6;
  --color-category-pink: #ec4899;
  --color-category-orange: #f97316;
  --color-category-red: #ef4444;
  --color-category-yellow: #eab308;
  --color-category-cyan: #06b6d4;
}
```

---

### 2.2 Typography

#### Font Families
```css
:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
  --font-brand: 'Inter', sans-serif;
}
```

#### Font Sizes
```css
:root {
  --text-xs: 0.75rem;      /* 12px */
  --text-sm: 0.875rem;     /* 14px */
  --text-base: 1rem;       /* 16px */
  --text-lg: 1.125rem;     /* 18px */
  --text-xl: 1.25rem;      /* 20px */
  --text-2xl: 1.5rem;      /* 24px */
  --text-3xl: 1.875rem;    /* 30px */
  --text-4xl: 2.25rem;     /* 36px */
}
```

#### Font Weights
```css
:root {
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
}
```

#### Line Heights
```css
:root {
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;
  --leading-loose: 2;
}
```

#### Letter Spacing
```css
:root {
  --tracking-tight: -0.01em;
  --tracking-normal: 0;
  --tracking-wide: 0.025em;
  --tracking-wider: 0.05em;
}
```

---

### 2.3 Spacing Scale

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
}
```

**Usage**: Maintain consistent spacing using this scale exclusively. No arbitrary margins/padding.

---

### 2.4 Effects & Styling

#### Border Radius
```css
:root {
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;
}
```

#### Shadows
```css
:root {
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  --shadow-glow: 0 0 40px rgba(99, 102, 241, 0.3);
  --shadow-inner: inset 0 2px 4px rgba(0, 0, 0, 0.05);
}
```

#### Glass Effect
```css
:root {
  --glass-bg: rgba(255, 255, 255, 0.05);
  --glass-border: rgba(255, 255, 255, 0.1);
  --glass-blur: blur(20px);
  --glass-backdrop: rgba(17, 24, 39, 0.5);
}

.glass {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: var(--glass-blur);
}
```

#### Borders
```css
:root {
  --border-thin: 1px;
  --border-base: 2px;
  --border-thick: 3px;
}
```

---

## Animation Specifications

### 3.1 Timing & Easing

#### Duration Scale
```css
:root {
  --duration-instant: 50ms;
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 350ms;
  --duration-slower: 500ms;
}
```

#### Easing Functions
```css
:root {
  --ease-linear: linear;
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

---

### 3.2 Standard Animations

#### Fade In
```css
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
```

**Usage**: Default entrance for elements. Duration: 250ms ease-out.

---

#### Fade In Up
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**Usage**: List items, modal content. Duration: 250ms ease-out, stagger 50ms.

---

#### Fade Out
```css
@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
```

**Usage**: Exit animations. Duration: 150ms ease-in.

---

#### Scale Up
```css
@keyframes scaleUp {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

**Usage**: Modal/popover entrance. Duration: 250ms ease-out.

---

#### Panel Open
```css
@keyframes panelOpen {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(8px);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0);
  }
}
```

**Usage**: Extension popup, sidebar. Duration: 250ms ease-out.

---

#### Pulse Glow
```css
@keyframes pulseGlow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
  }
  50% {
    box-shadow: 0 0 40px rgba(99, 102, 241, 0.5);
  }
}
```

**Usage**: Focus state, active indicators. Duration: 2s infinite.

---

#### Shimmer (Loading)
```css
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}
```

**Usage**: Skeleton loading. Duration: 2s infinite.

---

#### Spin
```css
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
```

**Usage**: Loading spinners. Duration: 1s infinite linear.

---

### 3.3 Interaction Animations

#### Hover State
- Duration: 150ms ease-out
- Scale: 1.02 (slight enlargement)
- Shadow increase: +1 level
- Opacity: if applicable, +0.05

#### Click/Active State
- Duration: 100ms ease-in
- Scale: 0.98 (slight compression)
- Shadow: -1 level
- Color shift: brightness 90%

#### Focus State
- Ring: 2px solid primary-500
- Ring offset: 2px
- Animation: none (instant)
- Duration: 150ms to appear on focus-visible

---

## Component Library

### 4.1 Buttons

#### Primary Button
- Background: `var(--color-primary-500)`
- Text: white
- Hover: brightness 110%
- Active: brightness 90%
- Disabled: opacity 50%
- Size: 40px height (md default)
- Padding: 8px 16px
- Border radius: `var(--radius-md)`
- Animation: 150ms ease-out

**Code**:
```html
<button class="btn btn-primary">
  Submit
</button>
```

---

#### Secondary Button
- Background: `var(--color-surface)`
- Text: `var(--color-text-primary)`
- Border: 1px `var(--color-border)`
- Hover: `var(--color-surface-hover)`
- Active: darker surface
- Size: 40px height (md default)

---

#### Ghost Button
- Background: transparent
- Text: primary-500
- Border: none
- Hover: opacity 80%
- Active: opacity 60%
- Used for: secondary actions, text links

---

#### Button Sizes

| Size | Height | Padding | Font |
|------|--------|---------|------|
| **sm** | 32px | 6px 12px | text-sm |
| **md** | 40px | 8px 16px | text-base |
| **lg** | 48px | 10px 20px | text-lg |
| **full** | N/A | N/A | Full width |

---

### 4.2 Input Fields

#### Text Input
```html
<input type="text" class="input" placeholder="Search...">
```

- Height: 40px
- Padding: 8px 12px
- Border: 1px `var(--color-border)`
- Border radius: `var(--radius-md)`
- Focus: primary ring
- Font: `var(--text-base)`

---

#### Textarea
```html
<textarea class="textarea" rows="4" placeholder="Enter content..."></textarea>
```

- Padding: 12px
- Min height: 100px
- Font: monospace (for code)
- Resize: vertical only
- Line height: relaxed

---

#### Select Dropdown
```html
<select class="select">
  <option>Option 1</option>
  <option>Option 2</option>
</select>
```

- Height: 40px
- Custom arrow icon
- Same styling as text input
- Hover: border color increase

---

### 4.3 Cards

#### Prompt Card
```
┌─────────────────────────────────┐
│ Title                           │
│                                 │
│ Description preview...          │
│                                 │
│ [Category]  [Tag1] [Tag2]       │
│ Last used: 2 hours ago          │
│                                 │
│ [Copy]  [Edit]  [More]          │
└─────────────────────────────────┘
```

- Background: `var(--color-surface)`
- Border: 1px `var(--color-border)`
- Border radius: `var(--radius-lg)`
- Padding: 16px
- Shadow: `var(--shadow-sm)`
- Hover: shadow increases, slight lift
- Transition: 250ms ease-out

---

#### Category Card
```
┌──────────────────┐
│ 🎨 Frontend      │
│ 12 prompts       │
│ Last updated:... │
│                  │
│ [Edit]  [Delete] │
└──────────────────┘
```

- Smaller than prompt cards
- Icon display with color
- Badge for count
- Hover state enlarges slightly

---

### 4.4 Modals & Dialogs

#### Standard Modal
```
┌─────────────────────────────────┐
│ Title                       [×]  │
├─────────────────────────────────┤
│                                 │
│ Modal content here              │
│                                 │
├─────────────────────────────────┤
│ [Cancel]              [Confirm]  │
└─────────────────────────────────┘
```

- Width: 500px (responsive)
- Backdrop: rgba(0, 0, 0, 0.5)
- Enter animation: scaleUp + fadeIn
- Exit animation: scale(0.95) + fadeOut
- Close: ESC key, X button, outside click

---

#### Confirmation Dialog
- Title: Action name (e.g., "Delete Prompt?")
- Description: Consequence text
- Buttons: [Cancel] [Confirm]
- Color: error for destructive actions

---

### 4.5 Navigation Components

#### Sidebar Navigation
```
┌──────────────────┐
│ PromptCopilot 📋│
│ [Search bar]     │
├──────────────────┤
│ 📊 Dashboard     │
│ 📝 Prompts       │
│ 📁 Categories    │
│ ⚙️  Settings     │
├──────────────────┤
│ [Share] [Sync]   │
└──────────────────┘
```

- Width: 260px (desktop)
- Collapsible on mobile
- Active item: highlighted + left accent
- Sections: grouped with headers
- Icons: consistent size (20px)

---

#### Top Navigation
```
┌─────────────────────────────────────────┐
│ [Menu] Search [Sort] [Theme] [Profile] │
└─────────────────────────────────────────┘
```

- Height: 56px
- Sticky on scroll
- Icons + text or icons only (responsive)
- Right-aligned actions

---

### 4.6 Data Display

#### Prompt Table
- Columns: Checkbox | Title | Category | Tags | Modified | Actions
- Row height: 48px
- Hover row: background highlight
- Sortable: click column header
- Checkbox: multi-select support

#### Category Tree
- Expandable/collapsible
- Indent per level
- Icon + color + text
- Count badge per category
- Drag-drop reordering (optional)

---

## Page Layouts

### 5.1 Web Dashboard

#### Dashboard Layout
```
┌──────────────────────────────────────────────┐
│ TopNav: Search | Sort | Theme | Profile     │
├────────────┬──────────────────────────────────┤
│            │                                  │
│ Sidebar    │      Main Content Area           │
│            │                                  │
│ • Dashboard│  ┌──────────────────────────┐   │
│ • Prompts  │  │ Dashboard / Prompt List  │   │
│ • Category │  │ ...                      │   │
│ • Settings │  │                          │   │
│            │  └──────────────────────────┘   │
├────────────┴──────────────────────────────────┤
│ Footer: Version | Docs | Support | Status    │
└──────────────────────────────────────────────┘
```

**Breakpoints**:
- Desktop (1200px+): Full sidebar
- Tablet (768px+): Collapsible sidebar
- Mobile (<768px): Bottom nav, full-width

---

#### Prompt List View
```
┌──────────────────────────────────────────┐
│ [Search] [Filter▼] [New Prompt+]         │
├──────────────────────────────────────────┤
│ Showing 20 of 100 prompts                │
├──────────────────────────────────────────┤
│ [☑] Title      | Category    | Modified │
├──────────────────────────────────────────┤
│ [☐] React..    | Frontend    | 2h ago   │
│ [☐] Debug..    | Bug Fixing  | 1d ago   │
│ [☐] API..      | Backend     | 3d ago   │
├──────────────────────────────────────────┤
│ < 1 2 3 4 5 >              [Bulk actions]│
└──────────────────────────────────────────┘
```

---

#### Prompt Detail/Editor
```
┌──────────────────────────────────────────┐
│ [Back] Title Input Box                   │
├──────────────────────────────────────────┤
│ Category: [Dropdown▼]  Tags: [Tag1] [x]  │
├──────────────────────────────────────────┤
│ Content Editor (Rich/Code)                │
│ ┌──────────────────────────────────────┐ │
│ │                                      │ │
│ │ Prompt content here...               │ │
│ │                                      │ │
│ └──────────────────────────────────────┘ │
├──────────────────────────────────────────┤
│ Variables: [Add Variable+]                │
│ • {{file}} - File path                   │
│ • {{selection}} - Selected code          │
├──────────────────────────────────────────┤
│ [Save]  [Duplicate]  [Delete]  [Share]  │
└──────────────────────────────────────────┘
```

---

### 5.2 Browser Extension

#### Popup UI (Compact)
```
┌───────────────────────┐
│ Search                │ ← Focus on load
│ [Search box.......]   │
├───────────────────────┤
│ Recent                │
│ • React Comp...       │ ← Clickable
│ • Debug Error...      │
│ • API Design...       │
├───────────────────────┤
│ [See all] [Settings]  │
└───────────────────────┘

Popup: 380px × 480px
```

---

#### Popup UI (Expanded)
```
┌──────────────────────────────┐
│ Search                       │
│ [Search box..............]   │
├──────────────────────────────┤
│ Category: [All▼] [Filter▼]   │
│                              │
│ Results (20 max)             │
│ ┌────────────────────────┐   │
│ │ Title                  │   │
│ │ Category: Frontend     │   │
│ │ [Copy] [Insert] [...]  │   │
│ ├────────────────────────┤   │
│ │ Title                  │   │
│ │ Category: Backend      │   │
│ │ [Copy] [Insert] [...]  │   │
│ └────────────────────────┘   │
│                              │
│ [New Prompt+]  [Settings]    │
└──────────────────────────────┘

Popup: 600px × 800px
```

---

## User Flows

### 6.1 Create Prompt Flow

```
User clicks "New Prompt+"
  ↓
Form modal opens
  ├─ Title input (required)
  ├─ Content editor (required)
  ├─ Category selector
  ├─ Tag input
  └─ Variables (optional)
  ↓
User fills form
  ↓
Validation success?
  ├─ No: Show errors
  └─ Yes: Continue
  ↓
User clicks "Save"
  ↓
API POST /api/prompts
  ↓
Success response?
  ├─ No: Show error toast
  └─ Yes: Continue
  ↓
Modal closes
  ↓
List updates with new prompt
  ↓
Success toast: "Prompt created"
  ↓
(Optional) Navigate to prompt detail
```

---

### 6.2 Search & Filter Flow

```
User types in search
  ↓
Debounce 300ms
  ↓
API GET /api/prompts/search?q=...
  ↓
Results return
  ↓
Show shimmer loading
  ↓
List animates in with fadeInUp
  ↓
User selects filters
  ↓
Combine search + filters
  ↓
Re-query API
  ↓
Animate results update
```

---

### 6.3 Browser Extension Insert Flow

```
User opens ChatGPT
  ↓
User presses Ctrl+Shift+P
  ↓
Extension popup opens (panelOpen animation)
  ↓
Search box auto-focused
  ↓
User types to search
  ↓
Results appear with fadeInUp
  ↓
User clicks "Insert"
  ↓
Variables substituted
  ↓
Text inserted into ChatGPT
  ↓
Popup closes (fadeOut)
  ↓
Usage tracked in backend
```

---

## Accessibility Guidelines

### 7.1 Color Contrast

**Minimum Ratios**:
- Text on background: 4.5:1 (AA)
- Large text (18pt+): 3:1 (AA)
- UI components: 3:1 (AA)
- Focus indicators: 3:1 minimum

**Testing**: Use WebAIM contrast checker or Lighthouse.

---

### 7.2 Keyboard Navigation

**Requirements**:
- All interactive elements keyboard accessible
- Tab order logical and visible
- Focus indicators always visible
- Enter activates buttons
- Escape closes modals
- Arrow keys for lists/navigation

**Testing**: Keyboard-only navigation through entire app.

---

### 7.3 Screen Readers

**Requirements**:
- Semantic HTML (`<button>`, `<input>`, `<nav>`, etc.)
- ARIA labels for icons: `aria-label="Delete"`
- Form labels: `<label for="id">`
- Alt text for images
- Live regions for dynamic content: `role="status"`, `aria-live="polite"`

**Testing**: NVDA, JAWS, Safari VoiceOver.

---

### 7.4 Focus Management

- Visible focus ring on all focusable elements
- Focus ring style: 2px solid primary-500
- Focus ring offset: 2px
- Never remove focus indicators
- Modal: trap focus inside modal

---

## Responsive Design

### 8.1 Breakpoints

```css
/* Mobile First */
$mobile: 320px;    /* Default */
$tablet: 768px;    /* @media (min-width: 768px) */
$desktop: 1024px;  /* @media (min-width: 1024px) */
$wide: 1280px;     /* @media (min-width: 1280px) */
```

### 8.2 Mobile Layout (< 768px)

- Single column layout
- Full-width sidebar → bottom tab navigation
- Hamburger menu for navigation
- Touch-friendly buttons: 44px minimum
- Stack cards vertically
- Modals: full-screen or 90vw
- Font size: slightly larger for readability

### 8.3 Tablet Layout (768px - 1024px)

- Two-column layout possible
- Sidebar collapsible (toggle button)
- Touch and keyboard support
- Cards in 2-column grid
- Bottom navigation → side navigation
- Modals: centered, max 600px

### 8.4 Desktop Layout (1024px+)

- Full sidebar (260px)
- Content area fluid
- Multi-column grids (2-3 columns)
- Full animations enabled
- All features visible
- Modals: centered, max 700px

---

## Visual Hierarchy

### 8.5 Emphasis Levels

```
Level 1: Page title
  Font: var(--text-4xl), semibold, color: primary-text

Level 2: Section heading
  Font: var(--text-2xl), semibold, color: primary-text

Level 3: Subsection heading
  Font: var(--text-lg), medium, color: primary-text

Level 4: Body text
  Font: var(--text-base), normal, color: secondary-text

Level 5: Supporting text
  Font: var(--text-sm), normal, color: muted-text
```

---

## Dark Mode Implementation

### 8.6 Dark Mode Toggle

**Location**: Top-right corner, next to profile

**Implementation**:
```html
<button class="theme-toggle" aria-label="Toggle dark mode">
  <SunIcon class="hidden dark:block" />
  <MoonIcon class="block dark:hidden" />
</button>
```

**Storage**: localStorage → persists on reload

**System Preference**: Detect `prefers-color-scheme` on first visit

---

## Loading States

### Skeleton Loading
- Placeholder content shape
- Shimmer animation
- Same layout as actual content
- Prevent layout shift

### Progress Indicators
- Circular spinner for indeterminate
- Progress bar for determinate (0-100%)
- Animated gradient shimmer
- Loading text: "Saving...", "Syncing...", etc.

---

## Error States

### Toast Notifications
```
┌─────────────────────────────────────┐
│ ⚠️  Error message text here    [×] │
└─────────────────────────────────────┘
```

**Position**: Top-right
**Colors**: Error (red), Success (green), Warning (orange), Info (blue)
**Duration**: 5 seconds (auto-dismiss)
**Actions**: Optional action button

---

### Inline Errors
```
┌─────────────────────┐
│ Email address       │
│ [invalid@email]     │
│ ❌ Invalid email    │
└─────────────────────┘
```

**Display**: Below form field
**Color**: error-500
**Icon**: Error icon

---

## Documentation

- **Storybook**: Component library showcase
- **Design System**: Figma file with all components
- **Implementation**: Code examples in each component
- **Changelog**: Track design updates

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2026  
**Status**: ✅ Complete & Ready for Implementation  
**Designer**: Design Team  
**Review Date**: March 31, 2026