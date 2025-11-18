export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface DomainResult {
  domain: string;
  links: SocialLink[];
  error?: string;
}

export interface SocialMediaPattern {
  name: string;
  patterns: RegExp[];
  icon: string;
  color: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: number;
  results: DomainResult[];
}

export interface SubdomainWithStatus {
  name: string;
  status: number | 'error' | 'unchecked';
}

export interface SubdomainResult {
  domain: string;
  subdomains: SubdomainWithStatus[];
  error?: string;
}

export interface SubdomainHistoryEntry {
  id: string;
  timestamp: number;
  results: SubdomainResult[];
}

export interface User {
  email: string;
  password?: string; // Optional for security, not stored in frontend state after login
  name?: string; // Added user name
  avatar?: string; // Added user avatar
}

// New Types for Methodology & Articles
export interface Tool {
  name: string;
  description: string;
  category: string;
  installation: string;
  examples: { command: string; description: string }[];
  flags: { flag: string; description: string }[];
  useCase: string;
  scenario: string;
  outputSample: string;
}

export interface Article {
  id: string;
  title: string;
  content: string; // HTML content from rich text editor
  author: string;
  authorId: string;
  authorAvatar: string;
  createdAt: string; // ISO date string
  tags: string[];
  isPublic: boolean;
  views: number;
  likes: number;
}
