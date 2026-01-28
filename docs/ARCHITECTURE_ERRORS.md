# Prompt Copilot - System Architecture & Error Management

**Version**: 1.0  
**Last Updated**: January 26, 2026  
**Classification**: Technical Documentation

---

## Table of Contents

1. [System Architecture Overview](#system-architecture-overview)
2. [Component Design](#component-design)
3. [Data Flow](#data-flow)
4. [Error Handling Framework](#error-handling-framework)
5. [Logging & Monitoring](#logging--monitoring)
6. [Database Design](#database-design)
7. [API Specifications](#api-specifications)
8. [Security Architecture](#security-architecture)

---

## System Architecture Overview

### High-Level Architecture

```
┌────────────────────────────────────────────────────────────┐
│                    Client Applications                      │
├──────────────┬──────────────────────┬──────────────────────┤
│              │                      │                      │
│  Web         │  Browser Extension   │  IDE Extensions      │
│  Dashboard   │  (Chrome, Firefox)   │  (VS Code,           │
│  (Next.js    │                      │   JetBrains)         │
│  PWA)        │                      │                      │
└──────┬───────┴──────────┬───────────┴──────────┬───────────┘
       │                  │                      │
       │    HTTP/WS       │      HTTP/WS         │      HTTP/WS
       │                  │                      │
       └──────────────────┼──────────────────────┘
                          │
        ┌─────────────────▼──────────────────┐
        │   API Gateway & Authentication     │
        │  ├─ NextAuth.js (JWT/OAuth)       │
        │  ├─ CORS Middleware               │
        │  ├─ Rate Limiting                 │
        │  ├─ Request Validation            │
        │  └─ Request Logging               │
        └─────────────────┬──────────────────┘
                          │
        ┌─────────────────▼──────────────────┐
        │    Business Logic Layer (API)      │
        │  ├─ Prompt Service                │
        │  ├─ Category Service              │
        │  ├─ Tag Service                   │
        │  ├─ Search Service                │
        │  ├─ Sync Service                  │
        │  ├─ User Service                  │
        │  └─ Integration Service           │
        └─────────────────┬──────────────────┘
                          │
        ┌─────────────────┴──────────────────┐
        │    Persistence Layer               │
        ├─────────────────┬──────────────────┤
        │                 │                  │
        │  PostgreSQL     │  Redis Cache     │
        │  (Supabase)     │  (Upstash)       │
        │                 │                  │
        └─────────────────┴──────────────────┘
```

### Architecture Principles

1. **Separation of Concerns**
   - Client logic isolated from server logic
   - Business logic separated from data access
   - Clear API boundaries

2. **Scalability**
   - Stateless API servers
   - Database connection pooling
   - Edge function support

3. **Reliability**
   - Error handling at all layers
   - Retry mechanisms
   - Graceful degradation

4. **Security**
   - End-to-end encryption options
   - Input validation
   - API rate limiting

---

## Component Design

### 1. Authentication Component

```typescript
// Architecture
NextAuth.js (JWT + OAuth)
├── Providers
│   ├── GitHub OAuth
│   ├── Google OAuth
│   └── Credentials
├── Session Management
│   ├── JWT Token
│   ├── Refresh Token
│   └── Session Callback
├── Pages
│   ├── Login Page
│   ├── Signup Page
│   ├── Error Page
│   └── Verify Request
└── Callbacks
    ├── JWT Callback
    ├── Session Callback
    └── Signin Callback
```

**Key Files**:
- `app/api/auth/[...nextauth]/route.ts` - NextAuth configuration
- `lib/auth.ts` - Auth utilities
- `components/auth/LoginForm.tsx` - Login UI
- `middleware.ts` - Auth middleware

---

### 2. Database & ORM Component

```typescript
// Prisma Schema Structure
PrismaClient
├── Users Model
├── Prompts Model
├── Categories Model
├── Tags Model
├── Versions Model
├── AI_Integrations Model
├── Sessions Model
└── Audit_Log Model
```

**Key Files**:
- `prisma/schema.prisma` - Database schema
- `prisma/migrations/` - Migration files
- `lib/db.ts` - Prisma client singleton
- `lib/database.types.ts` - Generated types

---

### 3. API Service Layer

```typescript
// Service Architecture
Services/
├── PromptService
│   ├── createPrompt()
│   ├── getPrompts()
│   ├── updatePrompt()
│   ├── deletePrompt()
│   └── searchPrompts()
├── CategoryService
│   ├── createCategory()
│   ├── getCategories()
│   ├── updateCategory()
│   └── deleteCategory()
├── SyncService
│   ├── getChanges()
│   ├── applyChanges()
│   └── resolveConflicts()
└── AIService
    ├── connectOpenAI()
    ├── connectClaude()
    └── generatePrompt()
```

**Pattern**: Dependency Injection with Constructor
```typescript
class PromptService {
  constructor(
    private db: PrismaClient,
    private cache: RedisClient,
    private logger: Logger
  ) {}
  
  async createPrompt(data: CreatePromptDTO): Promise<Prompt> {
    // Business logic
  }
}
```

---

### 4. API Routes Structure

```
app/api/
├── auth/
│   ├── [...nextauth]/route.ts
│   ├── register/route.ts
│   └── logout/route.ts
├── prompts/
│   ├── route.ts                    (GET, POST)
│   ├── [id]/route.ts              (GET, PATCH, DELETE)
│   ├── [id]/versions/route.ts
│   ├── search/route.ts
│   ├── import/route.ts
│   └── export/route.ts
├── categories/
│   ├── route.ts
│   ├── [id]/route.ts
│   └── reorder/route.ts
├── sync/
│   ├── status/route.ts
│   ├── changes/route.ts
│   └── apply/route.ts
└── integrations/
    ├── route.ts
    ├── [id]/route.ts
    └── [id]/test/route.ts
```

---

### 5. Web Dashboard Component

```typescript
// Page Structure
app/
├── (dashboard)/
│   ├── layout.tsx                 (Main Layout)
│   ├── page.tsx                  (Dashboard Home)
│   ├── prompts/
│   │   ├── page.tsx              (Prompt List)
│   │   ├── [id]/page.tsx         (Prompt Detail)
│   │   └── new/page.tsx          (Create Prompt)
│   ├── categories/page.tsx        (Category Management)
│   ├── settings/page.tsx          (User Settings)
│   └── analytics/page.tsx         (Analytics)
├── auth/
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   └── verify/page.tsx
└── error.tsx, not-found.tsx       (Error Pages)
```

---

### 6. Browser Extension Component

```
extension/
├── manifest.json                  (Extension config)
├── src/
│   ├── background/
│   │   └── service-worker.ts      (Background script)
│   ├── content/
│   │   └── content-script.ts      (Content script)
│   ├── popup/
│   │   ├── index.tsx              (Popup UI)
│   │   ├── styles.css
│   │   └── components/
│   ├── utils/
│   │   ├── api.ts                 (API client)
│   │   ├── storage.ts             (Storage mgmt)
│   │   └── detection.ts           (Site detection)
│   └── types/
│       └── index.ts               (TypeScript types)
└── public/
    └── icons/                     (Extension icons)
```

---

### 7. IDE Extensions Component

**VS Code**:
```
vscode-extension/
├── src/
│   ├── extension.ts               (Entry point)
│   ├── commands/
│   │   └── promptInsert.ts
│   ├── panels/
│   │   └── PromptPanel.ts
│   ├── services/
│   │   ├── api.ts
│   │   └── search.ts
│   └── utils/
├── package.json
└── tsconfig.json
```

**JetBrains**:
```
jetbrains-plugin/
├── src/
│   └── main/
│       ├── kotlin/
│       │   └── com/promptcopilot/
│       │       ├── actions/
│       │       ├── dialogs/
│       │       └── services/
│       └── resources/
│           └── META-INF/
│               └── plugin.xml
└── build.gradle.kts
```

---

## Data Flow

### User Authentication Flow

```
User Input
    ↓
Login Form Component
    ↓
NextAuth.js Provider
    ↓
OAuth/Credentials Handler
    ↓
Database Lookup/Creation
    ↓
JWT Token Generation
    ↓
Session Callback
    ↓
Database Storage
    ↓
Client-side Session Update
    ↓
Redirect to Dashboard
```

### Prompt Creation Flow

```
User Types Prompt in Web Dashboard
    ↓
Form Validation (Client)
    ↓
POST /api/prompts Request
    ↓
NextAuth Verification
    ↓
Input Sanitization
    ↓
Database Insert (Prisma)
    ↓
Cache Invalidation
    ↓
WebSocket Broadcast (Real-time)
    ↓
Response to Client
    ↓
Update UI with New Prompt
```

### Browser Extension Prompt Insertion Flow

```
User Opens ChatGPT.com
    ↓
Content Script Detects Input Field
    ↓
User Presses Ctrl+Shift+P
    ↓
Popup Opens with Search
    ↓
User Searches for Prompt
    ↓
Background Worker Fetches from API
    ↓
Results Display in Popup
    ↓
User Selects Prompt
    ↓
Variable Substitution (if needed)
    ↓
Text Inserted into Input Field
    ↓
Popup Closes
    ↓
Usage Tracked in Backend
```

### Cloud Sync Flow

```
User Edits Prompt on Device A
    ↓
Local Change Applied
    ↓
Sync Queue Added
    ↓
POST /api/sync/apply Request
    ↓
Server Processes Change
    ↓
Timestamp Updated
    ↓
WebSocket: Changes Broadcast
    ↓
Device B Receives Update
    ↓
Conflict Check
    ↓
Local State Updated
    ↓
UI Refreshed on Device B
```

---

## Error Handling Framework

### Error Classification System

#### 1. Client Errors (4xx)

```typescript
interface ClientError {
  status: 400 | 401 | 403 | 404 | 409 | 422;
  code: string;
  message: string;
  details?: Record<string, any>;
  retryable: false;
}

// Examples
export const Errors = {
  INVALID_INPUT: {
    status: 400,
    code: 'INVALID_INPUT',
    message: 'Request contains invalid data',
    retryable: false,
  },
  UNAUTHORIZED: {
    status: 401,
    code: 'UNAUTHORIZED',
    message: 'Authentication required',
    retryable: false,
  },
  FORBIDDEN: {
    status: 403,
    code: 'FORBIDDEN',
    message: 'Access denied',
    retryable: false,
  },
  NOT_FOUND: {
    status: 404,
    code: 'NOT_FOUND',
    message: 'Resource not found',
    retryable: false,
  },
  CONFLICT: {
    status: 409,
    code: 'CONFLICT',
    message: 'Resource conflict',
    retryable: true, // Can retry after resolving
  },
};
```

#### 2. Server Errors (5xx)

```typescript
interface ServerError {
  status: 500 | 502 | 503 | 504;
  code: string;
  message: string;
  requestId: string;
  retryable: true;
  retryAfter?: number;
}

export const Errors = {
  INTERNAL_SERVER_ERROR: {
    status: 500,
    code: 'INTERNAL_SERVER_ERROR',
    message: 'An unexpected error occurred',
    retryable: true,
  },
  SERVICE_UNAVAILABLE: {
    status: 503,
    code: 'SERVICE_UNAVAILABLE',
    message: 'Service temporarily unavailable',
    retryable: true,
    retryAfter: 60,
  },
  DATABASE_ERROR: {
    status: 500,
    code: 'DATABASE_ERROR',
    message: 'Database operation failed',
    retryable: true,
  },
};
```

### Error Handling Middleware

```typescript
// api/middleware/errorHandler.ts
export async function errorHandler(
  request: Request,
  handler: (req: Request) => Promise<Response>
): Promise<Response> {
  const requestId = generateRequestId();
  
  try {
    return await handler(request);
  } catch (error) {
    const errorResponse = normalizeError(error, requestId);
    
    // Log to Sentry
    Sentry.captureException(error, {
      extra: { requestId, url: request.url },
    });
    
    // Return error response
    return NextResponse.json(errorResponse, {
      status: errorResponse.status,
      headers: {
        'X-Request-ID': requestId,
        'Content-Type': 'application/json',
      },
    });
  }
}

function normalizeError(error: unknown, requestId: string): ErrorResponse {
  if (error instanceof ValidationError) {
    return {
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: error.message,
        details: error.details,
        requestId,
        timestamp: new Date().toISOString(),
      },
    };
  }
  
  if (error instanceof AuthError) {
    return {
      status: 401,
      error: {
        code: 'AUTHENTICATION_ERROR',
        message: 'Authentication failed',
        requestId,
        timestamp: new Date().toISOString(),
      },
    };
  }
  
  // Default to internal server error
  return {
    status: 500,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
      requestId,
      timestamp: new Date().toISOString(),
    },
  };
}
```

### Client-side Error Handling

```typescript
// lib/api-client.ts
export class APIClient {
  async request<T>(url: string, options: RequestInit): Promise<T> {
    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        const error = await response.json();
        throw new APIError(
          error.error.message,
          response.status,
          error.error.code,
          error.error.requestId
        );
      }
      
      return response.json();
    } catch (error) {
      if (error instanceof APIError) {
        // Handle API-specific errors
        this.handleAPIError(error);
      } else if (error instanceof TypeError) {
        // Network error
        throw new NetworkError('Network request failed');
      } else {
        // Unknown error
        throw new UnknownError('An unexpected error occurred');
      }
    }
  }
  
  private handleAPIError(error: APIError) {
    switch (error.status) {
      case 401:
        // Redirect to login
        window.location.href = '/auth/login';
        break;
      case 403:
        // Show permission denied
        toast.error('You do not have permission to perform this action');
        break;
      case 404:
        // Show not found
        toast.error('Resource not found');
        break;
      case 429:
        // Rate limited - implement backoff
        this.scheduleRetry(error);
        break;
      case 500:
        // Server error - show message
        toast.error('An error occurred on the server');
        break;
    }
  }
}
```

---

## Logging & Monitoring

### Logging Strategy

```typescript
// lib/logger.ts
export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
}

export interface LogContext {
  userId?: string;
  requestId?: string;
  endpoint?: string;
  duration?: number;
  error?: Error;
}

class Logger {
  log(level: LogLevel, message: string, context?: LogContext) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...context,
    };
    
    // Console in development
    if (process.env.NODE_ENV === 'development') {
      console[level](message, context);
    }
    
    // Send to Sentry for errors
    if (level === LogLevel.ERROR) {
      Sentry.captureMessage(message, 'error');
    }
    
    // Send to logging service
    if (process.env.LOGGING_SERVICE_URL) {
      fetch(process.env.LOGGING_SERVICE_URL, {
        method: 'POST',
        body: JSON.stringify(logEntry),
      }).catch(() => {}); // Fail silently
    }
  }
  
  info(message: string, context?: LogContext) {
    this.log(LogLevel.INFO, message, context);
  }
  
  error(message: string, error: Error, context?: LogContext) {
    this.log(LogLevel.ERROR, message, { ...context, error });
  }
}

export const logger = new Logger();
```

### Monitoring Integration

```typescript
// lib/monitoring.ts
import * as Sentry from '@sentry/nextjs';

export function initializeMonitoring() {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
    tracesSampleRate: 0.1,
    integrations: [
      new Sentry.Replay({
        maskAllText: true,
        blockAllMedia: true,
      }),
    ],
  });
}

export function captureMetric(name: string, value: number, tags?: Record<string, string>) {
  Sentry.captureMessage(`Metric: ${name} = ${value}`, 'info');
}

export function captureException(error: Error, context?: Record<string, any>) {
  Sentry.captureException(error, {
    extra: context,
  });
}
```

---

## Database Design

### Schema Overview

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  display_name VARCHAR(255),
  avatar_url TEXT,
  subscription_tier VARCHAR(50) DEFAULT 'free',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
);

-- Prompts Table
CREATE TABLE prompts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  description TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  tags TEXT[],
  variables JSONB,
  is_favorite BOOLEAN DEFAULT FALSE,
  usage_count INTEGER DEFAULT 0,
  success_rating FLOAT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_category_id (category_id),
  INDEX idx_created_at (created_at),
  INDEX idx_deleted_at (deleted_at),
  FULLTEXT INDEX idx_search (title, content, description)
);

-- Categories Table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  parent_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  description TEXT,
  icon VARCHAR(100),
  color VARCHAR(7),
  sort_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, name),
  INDEX idx_user_id (user_id),
  INDEX idx_parent_id (parent_id)
);

-- Versions Table
CREATE TABLE versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  prompt_id UUID NOT NULL REFERENCES prompts(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  content TEXT NOT NULL,
  changes_summary TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (prompt_id, version_number),
  INDEX idx_prompt_id (prompt_id)
);

-- Audit Log Table
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id),
  action VARCHAR(50) NOT NULL,
  resource_type VARCHAR(100),
  resource_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_created_at (created_at)
);
```

---

## API Specifications

### Prompt Endpoints

#### Create Prompt
```
POST /api/prompts

Request:
{
  "title": "React Component",
  "content": "Generate a React component for...",
  "description": "Optional description",
  "categoryId": "uuid",
  "tags": ["react", "components"],
  "variables": [
    { "name": "componentName", "type": "text", "required": true }
  ]
}

Response (201):
{
  "id": "uuid",
  "userId": "uuid",
  "title": "React Component",
  "content": "Generate a React component for...",
  "categoryId": "uuid",
  "tags": ["react", "components"],
  "variables": [...],
  "usageCount": 0,
  "successRating": 0,
  "createdAt": "2026-01-26T...",
  "updatedAt": "2026-01-26T..."
}

Error (400, 401):
{
  "status": 400,
  "error": {
    "code": "INVALID_INPUT",
    "message": "Title is required",
    "requestId": "req-123"
  }
}
```

#### Search Prompts
```
GET /api/prompts/search?q=react&category=frontend&limit=10&offset=0

Response (200):
{
  "results": [
    { ...prompt },
    { ...prompt }
  ],
  "total": 45,
  "limit": 10,
  "offset": 0,
  "hasMore": true
}
```

---

## Security Architecture

### Authentication & Authorization

```typescript
// lib/auth.ts
export async function requireAuth(request: Request) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    throw new UnauthorizedError('Authentication required');
  }
  
  return session;
}

export async function requireOwnership(
  userId: string,
  resourceUserId: string
) {
  if (userId !== resourceUserId) {
    throw new ForbiddenError('Access denied');
  }
}

// Usage in API route
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await requireAuth(request);
  const prompt = await db.prompt.findUnique({ where: { id: params.id } });
  
  await requireOwnership(session.user.id, prompt.userId);
  
  // Update prompt...
}
```

### Input Validation & Sanitization

```typescript
// lib/validation.ts
import { z } from 'zod';

export const CreatePromptSchema = z.object({
  title: z.string().min(1).max(255),
  content: z.string().min(1).max(50000),
  description: z.string().max(1000).optional(),
  categoryId: z.string().uuid().optional(),
  tags: z.array(z.string()).max(20),
  variables: z.array(z.object({
    name: z.string(),
    type: z.enum(['text', 'file', 'selection', 'code']),
    required: z.boolean().optional(),
    defaultValue: z.string().optional(),
  })).optional(),
});

export type CreatePromptInput = z.infer<typeof CreatePromptSchema>;

// Usage
export async function POST(request: Request) {
  const body = await request.json();
  
  const validation = CreatePromptSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json(
      {
        status: 400,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid input',
          details: validation.error.errors,
        },
      },
      { status: 400 }
    );
  }
  
  // Process validated data...
}
```

### Rate Limiting

```typescript
// lib/rate-limit.ts
import { RateLimiterMemory } from 'rate-limiter-flexible';

const rateLimiters = {
  api: new RateLimiterMemory({
    points: 100,
    duration: 60, // 100 requests per minute
  }),
  login: new RateLimiterMemory({
    points: 5,
    duration: 900, // 5 attempts per 15 minutes
  }),
};

export async function checkRateLimit(
  identifier: string,
  limiter: 'api' | 'login'
) {
  try {
    await rateLimiters[limiter].consume(identifier);
  } catch (error) {
    throw new RateLimitError('Too many requests');
  }
}

// Usage
export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  
  try {
    await checkRateLimit(ip, 'api');
  } catch (error) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429 }
    );
  }
  
  // Process request...
}
```

---

## Conclusion

This document provides the complete technical blueprint for Prompt Copilot. Refer to specific sections when implementing features or troubleshooting issues.

**Key Takeaways**:
- Modular, service-oriented architecture
- Comprehensive error handling at all layers
- Security-first design
- Observable and monitorable system
- Scalable to enterprise needs

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2026  
**Owner**: Architecture Team  
**Status**: Ready for Implementation