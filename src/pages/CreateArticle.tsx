import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import { useAuth } from '../contexts/AuthContext';
import { Article } from '../types';

const CreateArticle: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) {
      alert('Title and content are required.');
      return;
    }
    setLoading(true);

    // Simulate API call and saving to localStorage
    setTimeout(() => {
      const newArticle: Article = {
        id: `user-article-${Date.now()}`,
        title,
        content,
        tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
        isPublic,
        author: user?.name || user?.email || 'Anonymous',
        authorId: user?.email || 'anonymous',
        authorAvatar: user?.avatar || `https://i.pravatar.cc/150?u=${user?.email}`,
        createdAt: new Date().toISOString(),
        views: 0,
        likes: 0,
      };

      const existingArticles = JSON.parse(localStorage.getItem('user-articles') || '[]');
      localStorage.setItem('user-articles', JSON.stringify([newArticle, ...existingArticles]));
      
      setLoading(false);
      alert('Article created successfully! (Saved to local storage)');
      navigate('/my-articles');
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="page-header">Write a New Article</h1>
      <p className="page-subheader">Share your knowledge with the community.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary mb-1">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 bg-white dark:bg-dark-bg border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Your Awesome Article Title"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary mb-1">Content</label>
          <ReactQuill theme="snow" value={content} onChange={setContent} />
        </div>

        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary mb-1">Tags</label>
          <input
            type="text"
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full px-4 py-2 bg-white dark:bg-dark-bg border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="e.g., XSS, Recon, Bug Bounty Tip"
          />
          <p className="text-xs text-gray-500 mt-1">Comma-separated values.</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Visibility</span>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="visibility" checked={isPublic} onChange={() => setIsPublic(true)} className="form-radio text-blue-600" />
              Public
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="visibility" checked={!isPublic} onChange={() => setIsPublic(false)} className="form-radio text-blue-600" />
              Private
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {loading ? 'Publishing...' : 'Publish Article'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateArticle;
