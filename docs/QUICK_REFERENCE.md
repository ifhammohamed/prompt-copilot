# Prompt Copilot - Quick Reference & Command Guide

**Version**: 1.0  
**Last Updated**: January 26, 2026  

---

## 📚 Documentation Quick Links

| Document | Purpose | Who Reads | Time |
|----------|---------|-----------|------|
| SRS.md | Requirements & features | Everyone | 15 min |
| UI_UX_DESIGN.md | Design system specs | Designers, Frontend | 20 min |
| IMPLEMENTATION_GUIDE.md | Tech stack & architecture | Developers | 45 min |
| DEVELOPMENT_ROADMAP.md | Timeline & milestones | Managers, Leadership | 30 min |
| FEATURE_CHECKLIST.md | Task tracking | Engineers | Ongoing |
| ARCHITECTURE_ERRORS.md | System design & errors | Backend, DevOps | 40 min |

---

## 🚀 Development Quick Start

### Day 1: Environment Setup

```bash
# Clone repository
git clone https://github.com/prompt-copilot/main.git
cd prompt-copilot

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local

# Start development environment
docker-compose up -d  # Start PostgreSQL + Redis

# Run dev server
npm run dev

# Create database schema
npm run prisma:migrate:dev

# Seed development data
npm run prisma:seed

# Open browser
open http://localhost:3000
```

### Day 2-3: First Feature Implementation

```bash
# Create feature branch
git checkout -b feature/my-feature

# Start development
npm run dev

# Watch tests
npm run test:watch

# Type checking
npm run type-check

# Linting
npm run lint

# Formatting
npm run format
```

---

## 📋 Development Workflows

### Creating a New API Endpoint

```typescript
// 1. Define the route: app/api/resource/route.ts
export async function POST(request: Request) {
  // 2. Authenticate
  const session = await requireAuth(request);
  
  // 3. Validate input
  const body = await request.json();
  const validation = YourSchema.safeParse(body);
  if (!validation.success) {
    return errorResponse(400, 'VALIDATION_ERROR');
  }
  
  // 4. Call service
  const result = await resourceService.create(validation.data);
  
  // 5. Return response
  return successResponse(201, result);
}

// 2. Create service: lib/services/resourceService.ts
class ResourceService {
  async create(data: CreateResourceDTO) {
    // Business logic
    return db.resource.create({ data });
  }
}

// 3. Add tests: __tests__/api/resource.test.ts
describe('POST /api/resource', () => {
  it('should create resource', async () => {
    const response = await fetch('/api/resource', {
      method: 'POST',
      body: JSON.stringify({ /* test data */ }),
    });
    expect(response.status).toBe(201);
  });
});
```

### Creating a React Component

```typescript
// 1. Component file: components/PromptCard.tsx
'use client';

import { FC } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface PromptCardProps {
  id: string;
  title: string;
  content: string;
  onSelect: (id: string) => void;
}

export const PromptCard: FC<PromptCardProps> = ({
  id,
  title,
  content,
  onSelect,
}) => {
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600 mt-2">{content.slice(0, 100)}...</p>
      <Button
        onClick={() => onSelect(id)}
        className="mt-4 w-full"
      >
        Select
      </Button>
    </Card>
  );
};

// 2. Test file: components/__tests__/PromptCard.test.tsx
import { render, screen } from '@testing-library/react';
import { PromptCard } from '@/components/PromptCard';

describe('PromptCard', () => {
  it('should render prompt data', () => {
    render(
      <PromptCard
        id="1"
        title="Test"
        content="Content"
        onSelect={jest.fn()}
      />
    );
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});
```

### Database Migration

```bash
# Create migration
npm run prisma:migrate:dev --name add_new_field

# Review migration in: prisma/migrations/[timestamp]_add_new_field/migration.sql

# Revert migration (dev only)
npm run prisma:migrate:resolve --rolled_back [migration_name]

# Reset database (dev only)
npm run prisma:migrate:reset --force
```

---

## 🔍 Common Commands

### Development

```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run type-check       # Run TypeScript type check
```

### Testing

```bash
npm run test             # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # With coverage report
npm run test:e2e         # E2E tests (Cypress)
```

### Database

```bash
npm run prisma:studio   # Open Prisma Studio
npm run prisma:seed     # Seed database
npm run prisma:generate # Generate Prisma client
```

### Extensions

```bash
npm run build:extension # Build browser extension
npm run build:vscode    # Build VS Code extension
npm run build:jetbrains # Build JetBrains plugin
```

---

## 🐛 Debugging Guide

### Browser Extension

```javascript
// In extension popup/content script
console.log('Debug info');

// Open DevTools: Right-click extension icon → Inspect popup
// Or: chrome://extensions → Prompt Copilot → Details → Inspect views

// Check storage
chrome.storage.local.get(null, (items) => {
  console.log('Storage:', items);
});

// Check service worker logs
// chrome://extensions → Prompt Copilot → Service Worker → Show logs
```

### Next.js API Routes

```bash
# Enable debugging
DEBUG=* npm run dev

# Check request/response
# Look in browser DevTools Network tab
# Or use curl:
curl -X POST http://localhost:3000/api/prompts \
  -H "Content-Type: application/json" \
  -d '{"title":"test"}'
```

### Database Issues

```bash
# Open Prisma Studio
npm run prisma:studio

# Check database directly
# Connect to PostgreSQL:
psql postgresql://user:password@host/database

# View logs
# Check vercel logs for production
vercel logs
```

---

## ✅ Code Review Checklist

### Before Pushing Code

- [ ] `npm run lint` passes
- [ ] `npm run format` applied
- [ ] `npm run type-check` passes
- [ ] Tests pass: `npm run test`
- [ ] No console.log in production code
- [ ] No hardcoded values
- [ ] Error handling implemented
- [ ] TypeScript types properly defined
- [ ] Comments for complex logic
- [ ] API changes documented

### Before Merging PR

- [ ] Code review approved
- [ ] CI/CD pipeline passes
- [ ] No conflicts with main branch
- [ ] Tests pass on all branches
- [ ] Database migrations included
- [ ] Documentation updated
- [ ] Performance implications reviewed
- [ ] Security implications reviewed

---

## 📊 Monitoring & Logs

### Local Development

```bash
# View logs
npm run dev  # All logs appear in terminal

# Watch for errors
npm run dev 2>&1 | grep -i error

# Database logs
npm run prisma:studio  # Visual query inspection
```

### Production (Vercel)

```bash
# View production logs
vercel logs

# View specific function logs
vercel logs [function-name]

# Stream logs in real-time
vercel logs --follow
```

### Error Tracking (Sentry)

```typescript
// Capture error
Sentry.captureException(new Error('Test error'), {
  extra: { userId: '123' },
});

// Capture message
Sentry.captureMessage('Test message', 'info');
```

---

## 🔑 Environment Variables

### Development (.env.local)

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/prompt_copilot

# Redis
REDIS_URL=redis://localhost:6379

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# OAuth
GITHUB_ID=your-github-app-id
GITHUB_SECRET=your-github-app-secret
GOOGLE_ID=your-google-app-id
GOOGLE_SECRET=your-google-app-secret

# External Services
SENTRY_DSN=your-sentry-dsn
POSTHOG_KEY=your-posthog-key
```

### Production (.env.production)

```env
# Same as above but with production credentials
DATABASE_URL=[production-db-url]
NEXTAUTH_SECRET=[strong-random-secret]
# etc.
```

---

## 🚀 Deployment Checklist

### Pre-Deployment

- [ ] All tests passing
- [ ] Code review approved
- [ ] Documentation updated
- [ ] Database migrations ready
- [ ] Environment variables configured
- [ ] Sentry project configured
- [ ] Analytics configured

### Deployment (Vercel)

```bash
# Deploy to staging
git push origin feature-branch
# Automatic preview deployment

# Deploy to production
git pull origin main
git push origin main
# Automatic production deployment
```

### Post-Deployment

- [ ] Smoke tests passed
- [ ] Error tracking active
- [ ] Performance metrics normal
- [ ] Database migrations applied
- [ ] All features working
- [ ] Users notified (if necessary)
- [ ] Monitor for 24 hours

---

## 📞 Getting Help

### Documentation
- **Architecture**: See `ARCHITECTURE_ERRORS.md`
- **Features**: See `SRS.md`
- **Design**: See `UI_UX_DESIGN.md`
- **Tasks**: See `FEATURE_CHECKLIST.md`

### Communication
- **Quick questions**: Slack #dev
- **Architecture decisions**: Slack #architecture
- **Design feedback**: Slack #design
- **Critical issues**: Direct DM tech lead

### Resources
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/en-US/)

---

## 🎯 Common Issues & Solutions

### Issue: Port 3000 already in use

```bash
# Kill process using port
lsof -i :3000
kill -9 [PID]

# Or use different port
PORT=3001 npm run dev
```

### Issue: Database connection error

```bash
# Check if PostgreSQL is running
docker-compose ps

# Restart database
docker-compose restart postgres

# Check connection string
echo $DATABASE_URL
```

### Issue: NextAuth session not working

```bash
# Check NextAuth secret
echo $NEXTAUTH_SECRET

# Clear cookies in browser DevTools
# Then retry login

# Check NextAuth config in auth/[...nextauth]/route.ts
```

### Issue: Extension not loading

```bash
# Rebuild extension
npm run build:extension

# Clear extension cache (Chrome)
# Go to chrome://extensions
# Disable and re-enable Prompt Copilot

# Check manifest.json syntax
```

---

## 📈 Performance Tips

### Frontend Optimization

```typescript
// Use dynamic imports for large components
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./Heavy'), {
  loading: () => <Skeleton />,
});

// Use suspense for data fetching
<Suspense fallback={<Loading />}>
  <PromptList />
</Suspense>

// Memoize expensive computations
const memoizedValue = useMemo(() => expensiveCompute(), [deps]);
```

### API Optimization

```typescript
// Implement pagination
const take = 20;
const skip = (page - 1) * take;
const results = await db.prompt.findMany({ take, skip });

// Use select to fetch only needed fields
const prompts = await db.prompt.findMany({
  select: { id: true, title: true }, // Not content
});

// Implement caching
const cached = await cache.get(`prompts:${userId}`);
if (cached) return cached;
```

---

## 🔒 Security Reminders

- ✅ Never commit .env files
- ✅ Always validate user input
- ✅ Use parameterized queries (Prisma does this)
- ✅ Hash passwords (bcryptjs)
- ✅ Verify JWT tokens on each request
- ✅ Use HTTPS in production
- ✅ Implement rate limiting
- ✅ Sanitize user-generated content
- ✅ Keep dependencies updated: `npm audit`
- ✅ Review security logs in Sentry

---

## 📝 Useful Scripts

Add to `package.json` scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "prisma:studio": "prisma studio",
    "prisma:seed": "node prisma/seed.ts",
    "prisma:migrate:dev": "prisma migrate dev",
    "db:reset": "prisma migrate reset",
    "docker:up": "docker-compose up -d",
    "docker:down": "docker-compose down",
    "docker:logs": "docker-compose logs -f"
  }
}
```

---

**Version**: 1.0  
**Last Updated**: January 26, 2026  
**Status**: Ready to Use