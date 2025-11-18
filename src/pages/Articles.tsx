import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockArticles } from '../data/articles';
import { Article } from '../types';
import { motion } from 'framer-motion';
import { Search, PlusCircle } from 'lucide-react';

const Articles: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const publicArticles = useMemo(() => {
    return mockArticles
      .filter(article => article.isPublic)
      .filter(article => 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [searchQuery]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="page-header">Articles</h1>
          <p className="page-subheader">Insights and findings from the security community.</p>
        </div>
        <button
          onClick={() => navigate('/articles/new')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          <PlusCircle size={20} />
          Write Article
        </button>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search articles by title or tag..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white dark:bg-dark-bg border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {publicArticles.map(article => (
          <motion.div key={article.id} variants={itemVariants}>
            <ArticleCard article={article} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

const ArticleCard: React.FC<{ article: Article }> = ({ article }) => (
  <Link to={`/articles/${article.id}`} className="card block h-full group overflow-hidden">
    <div className="p-6 flex flex-col h-full">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-4">
          <img src={article.authorAvatar} alt={article.author} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-semibold text-gray-800 dark:text-dark-text">{article.author}</p>
            <p className="text-xs text-gray-500 dark:text-dark-text-secondary">{new Date(article.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">{article.title}</h3>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {article.tags.map(tag => (
          <span key={tag} className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-dark-bg-secondary text-gray-600 dark:text-dark-text-secondary rounded-full">{tag}</span>
        ))}
      </div>
    </div>
  </Link>
);

export default Articles;
