import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockArticles } from '../data/articles';
import { ArrowLeft, Eye, Heart, MessageSquare } from 'lucide-react';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = mockArticles.find(a => a.id === id);

  if (!article) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Article not found</h2>
        <Link to="/articles" className="text-blue-500 hover:underline mt-4 inline-block">Back to Articles</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/articles" className="inline-flex items-center gap-2 text-blue-500 hover:underline mb-8">
        <ArrowLeft size={18} />
        Back to all articles
      </Link>

      <article className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{article.title}</h1>
          <div className="flex items-center gap-4 text-gray-500 dark:text-dark-text-secondary">
            <div className="flex items-center gap-3">
              <img src={article.authorAvatar} alt={article.author} className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-semibold text-gray-800 dark:text-dark-text">{article.author}</p>
                <p className="text-sm">{new Date(article.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>
          </div>
        </header>

        <div 
          className="prose prose-lg dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-dark-border">
          <div className="flex flex-wrap gap-2 mb-8">
            {article.tags.map(tag => (
              <span key={tag} className="px-3 py-1 text-sm font-medium bg-gray-100 dark:bg-dark-bg-secondary text-gray-600 dark:text-dark-text-secondary rounded-full">{tag}</span>
            ))}
          </div>
          <div className="flex items-center gap-6 text-gray-500 dark:text-dark-text-secondary">
            <div className="flex items-center gap-2">
              <Eye size={18} />
              <span>{article.views.toLocaleString()} views</span>
            </div>
            <button className="flex items-center gap-2 hover:text-red-500 transition-colors disabled:opacity-50" title="Liking requires a backend">
              <Heart size={18} />
              <span>{article.likes.toLocaleString()} likes</span>
            </button>
             <button className="flex items-center gap-2 hover:text-blue-500 transition-colors disabled:opacity-50" title="Commenting requires a backend">
              <MessageSquare size={18} />
              <span>Comments</span>
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
};

export default ArticleDetail;
