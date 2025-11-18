import { Article } from '../types';

// Mock data for the articles platform.
// In a real application, this would come from a database.

export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'A Deep Dive into Reconnaissance for Bug Bounties',
    content: '<h2>The Foundation of Every Good Hunt</h2><p>Reconnaissance is arguably the most critical phase in bug bounty hunting. Without a thorough understanding of your target\'s attack surface, you\'re essentially flying blind. This article covers the essential steps...</p>',
    author: 'Krrish Bajaj',
    authorId: 'krrish-bajaj',
    authorAvatar: 'https://avatars.githubusercontent.com/u/77529454?v=4',
    createdAt: '2025-07-15T10:00:00Z',
    tags: ['Recon', 'Bug Bounty', 'Methodology'],
    isPublic: true,
    views: 1250,
    likes: 150,
  },
  {
    id: '2',
    title: 'Finding Your First XSS Vulnerability',
    content: '<h2>From Reflected to Stored</h2><p>Cross-Site Scripting (XSS) is a common web vulnerability that every bug bounty hunter should know how to find and exploit. This guide will walk you through the basics, providing you with actionable techniques and payloads.</p>',
    author: 'Jane Security',
    authorId: 'jane-security',
    authorAvatar: 'https://i.pravatar.cc/150?u=jane',
    createdAt: '2025-07-12T14:30:00Z',
    tags: ['XSS', 'Web Security', 'Beginner'],
    isPublic: true,
    views: 3400,
    likes: 420,
  },
  {
    id: '3',
    title: 'My Private Research Notes on SSRF',
    content: '<h2>Internal Network Exploration</h2><p>These are my personal notes on advanced Server-Side Request Forgery (SSRF) techniques. I\'m exploring how to bypass common filters and pivot into internal cloud metadata services.</p>',
    author: 'Krrish Bajaj',
    authorId: 'krrish-bajaj',
    authorAvatar: 'https://avatars.githubusercontent.com/u/77529454?v=4',
    createdAt: '2025-07-10T09:00:00Z',
    tags: ['SSRF', 'Research', 'Private'],
    isPublic: false,
    views: 1,
    likes: 0,
  },
];
