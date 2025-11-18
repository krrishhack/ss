import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { PlusCircle, Edit, Trash2, Eye, EyeOff } from 'lucide-react';

const MyArticles: React.FC = () => {
  const { user } = useAuth();
  const [myArticles, setMyArticles] = useState<Article[]>([]);

  useEffect(() => {
    // In a real app, this would be an API call. Here we simulate it with localStorage.
    const allArticles = JSON.parse(localStorage.getItem('user-articles') || '[]');
    // We also include the private mock article for demo purposes.
    const mockPrivateArticle = {
        id: '3',
        title: 'My Private Research Notes on SSRF',
        content: '<h2>Internal Network Exploration</h2><p>These are my personal notes on advanced Server-Side Request Forgery (SSRF) techniques.</p>',
        author: 'Krrish Bajaj',
        authorId: 'krrish-bajaj',
        authorAvatar: 'https://avatars.githubusercontent.com/u/77529454?v=4',
        createdAt: '2025-07-10T09:00:00Z',
        tags: ['SSRF', 'Research', 'Private'],
        isPublic: false,
        views: 1,
        likes: 0,
    };
    setMyArticles([...allArticles, mockPrivateArticle]);
  }, [user]);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      // Logic to delete from localStorage
      alert('Delete functionality requires a backend. This is a simulation.');
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="page-header">My Articles</h1>
          <p className="page-subheader">Manage your written content.</p>
        </div>
        <Link to="/articles/new" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
          <PlusCircle size={20} />
          New Article
        </Link>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-dark-bg-secondary border-b border-gray-200 dark:border-dark-border">
              <tr>
                <th className="p-4 font-semibold">Title</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Created</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {myArticles.map(article => (
                <tr key={article.id} className="border-b border-gray-200 dark:border-dark-border last:border-b-0">
                  <td className="p-4 font-medium">{article.title}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium rounded-full ${article.isPublic ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'}`}>
                      {article.isPublic ? <Eye size={12} /> : <EyeOff size={12} />}
                      {article.isPublic ? 'Public' : 'Private'}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500 dark:text-dark-text-secondary">{new Date(article.createdAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-500 hover:text-blue-500" title="Edit (requires backend)">
                        <Edit size={18} />
                      </button>
                      <button onClick={() => handleDelete(article.id)} className="p-2 text-gray-500 hover:text-red-500" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
       {myArticles.length === 0 && (
        <div className="text-center py-16">
            <p className="text-gray-500 dark:text-dark-text-secondary">You haven't written any articles yet.</p>
        </div>
      )}
    </div>
  );
};

export default MyArticles;
