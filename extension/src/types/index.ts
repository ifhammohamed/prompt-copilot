export interface Prompt {
  id: string;
  title: string;
  content: string;
  description?: string;
  categoryId?: string;
  category?: {
    id: string;
    name: string;
    icon?: string;
    color?: string;
  };
  tags: string[];
  isFavorite: boolean;
  usageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  parentId?: string;
}

export interface PromptsResponse {
  prompts: Prompt[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
}

export interface Message {
  type: 'INSERT_PROMPT' | 'GET_AUTH_STATUS' | 'AUTH_STATUS' | 'TOGGLE_PANEL' | 'SHOW_PANEL' | 'HIDE_PANEL' | 'OPEN_FLOATING_PANEL';
  payload?: any;
}
