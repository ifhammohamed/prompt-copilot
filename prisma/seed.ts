import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // 1. Get or Create User
  let user = await prisma.user.findFirst();
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: 'dev@promptcopilot.local',
        name: 'Dev User',
        displayName: 'Dev User',
        preferences: { theme: 'dark', defaultAI: 'chatgpt' },
      },
    });
    console.log(`👤 Created default user: ${user.email}`);
  } else {
    console.log(`👤 Using existing user: ${user.email}`);
  }

  const userId = user.id;

  // 2. Create Categories
  const categories = [
    { name: 'Work Prompts', icon: '📁', color: '#3b82f6', description: 'Prompts for professional tasks and office work' },
    { name: 'Coding', icon: '💻', color: '#10b981', description: 'Programming, debugging, and software architecture' },
    { name: 'Personal', icon: '🏠', color: '#f59e0b', description: 'Life management, hobbies, and personal growth' },
    { name: 'Creative', icon: '🎨', color: '#8b5cf6', description: 'Writing, brainstorming, and design ideas' },
  ];

  console.log('📂 Creating categories...');
  const createdCategories = [];
  for (const cat of categories) {
    const category = await prisma.category.upsert({
      where: { userId_name: { userId, name: cat.name } },
      update: cat,
      create: { ...cat, userId },
    });
    createdCategories.push(category);
  }

  // 3. Create Prompts
  const workCat = createdCategories.find(c => c.name === 'Work Prompts');
  const codeCat = createdCategories.find(c => c.name === 'Coding');

  const prompts = [
    {
      title: 'Email Responder',
      content: 'Rewrite the following email to be more professional and concise:\n\n{{email_content}}',
      description: 'Polishes rough email drafts',
      categoryId: workCat?.id,
      tags: ['email', 'professional', 'writing'],
    },
    {
      title: 'Meeting Summary',
      content: 'Extract key action items and summarize this meeting transcript:\n\n{{transcript}}',
      description: 'Summarizes transcripts into bullet points',
      categoryId: workCat?.id,
      tags: ['productivity', 'meeting'],
    },
    {
      title: 'React Component Generator',
      content: 'Create a responsive React component for {{component_name}} using Tailwind CSS. Include types if applicable.',
      description: 'Generates UI components',
      categoryId: codeCat?.id,
      tags: ['react', 'frontend', 'typescript'],
    },
    {
      title: 'SQL Query Generator',
      content: 'Write a PostgreSQL query to {{task}} given the following schema:\n\n{{schema}}',
      description: 'Converts natural language to SQL',
      categoryId: codeCat?.id,
      tags: ['sql', 'database', 'backend'],
    },
    {
      title: 'Unit Test Builder',
      content: 'Write Vitest unit tests for the following TypeScript function:\n\n{{function_code}}',
      description: 'Generates test cases',
      categoryId: codeCat?.id,
      tags: ['testing', 'typescript', 'vitest'],
    },
  ];

  console.log('📝 Creating prompts...');
  for (const p of prompts) {
    await prisma.prompt.create({
      data: {
        ...p,
        userId,
        variables: JSON.stringify([]), // Default empty variables
      },
    });
  }

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
