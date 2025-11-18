import React, { useState, useMemo } from 'react';
import { tools, toolCategories } from '../data/tools';
import { Tool } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import ToolDetailModal from '../components/methodology/ToolDetailModal';

const Methodology: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(toolCategories[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);

  const filteredTools = useMemo(() => {
    return tools
      .filter(tool => tool.category === activeCategory)
      .filter(tool => tool.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [activeCategory, searchQuery]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <div>
        <h1 className="page-header">Bug Bounty Methodology</h1>
        <p className="page-subheader">An organized library of 70+ essential tools for security research and bug hunting.</p>

        {/* Search and Filter */}
        <div className="sticky top-0 z-10 bg-gray-50/80 dark:bg-dark-bg-secondary/80 backdrop-blur-sm py-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tools in this category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-dark-bg border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="mt-4 overflow-x-auto">
            <div className="flex space-x-2 pb-2">
              {toolCategories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-colors ${
                    activeCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-dark-card text-gray-700 dark:text-dark-text-secondary hover:bg-gray-200 dark:hover:bg-dark-card-hover'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tools Grid */}
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {filteredTools.map(tool => (
            <motion.div key={tool.name} variants={itemVariants}>
              <ToolCard tool={tool} onSelect={() => setSelectedTool(tool)} />
            </motion.div>
          ))}
        </motion.div>
        {filteredTools.length === 0 && (
            <div className="text-center py-16 col-span-full">
                <p className="text-gray-500 dark:text-dark-text-secondary">No tools found matching your search.</p>
            </div>
        )}
      </div>

      <AnimatePresence>
        {selectedTool && (
          <ToolDetailModal tool={selectedTool} onClose={() => setSelectedTool(null)} />
        )}
      </AnimatePresence>
    </>
  );
};

const ToolCard: React.FC<{ tool: Tool; onSelect: () => void }> = ({ tool, onSelect }) => {
  return (
    <button
      onClick={onSelect}
      className="card w-full h-full p-5 text-left group hover:-translate-y-1 transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <h3 className="font-bold text-lg text-gray-800 dark:text-dark-text group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">{tool.name}</h3>
      <p className="text-sm text-gray-500 dark:text-dark-text-secondary mt-1 line-clamp-2">{tool.description}</p>
    </button>
  );
};

export default Methodology;
