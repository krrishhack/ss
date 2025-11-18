import React from 'react';
import { Tool } from '../../types';
import { motion } from 'framer-motion';
import { X, Terminal, Clipboard, Check } from 'lucide-react';
import CodeBlock from '../ui/CodeBlock';

interface ToolDetailModalProps {
  tool: Tool;
  onClose: () => void;
}

const ToolDetailModal: React.FC<ToolDetailModalProps> = ({ tool, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 bg-black/60 z-40 flex justify-end"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: '0%' }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="w-full max-w-2xl h-full bg-white dark:bg-dark-bg-secondary shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex-shrink-0 p-6 border-b border-gray-200 dark:border-dark-border flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text">{tool.name}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-card">
            <X className="w-6 h-6 text-gray-500 dark:text-dark-text-secondary" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <p className="text-gray-600 dark:text-dark-text-secondary">{tool.description}</p>
          
          <Section title="Installation">
            <CodeBlock code={tool.installation} language="bash" />
          </Section>

          <Section title="Usage Examples">
            <div className="space-y-4">
              {tool.examples.map((ex, i) => (
                <div key={i}>
                  <p className="text-sm text-gray-600 dark:text-dark-text-secondary mb-1">{ex.description}</p>
                  <CodeBlock code={ex.command} language="bash" />
                </div>
              ))}
            </div>
          </Section>

          <Section title="Important Flags">
            <ul className="space-y-2">
              {tool.flags.map((flag, i) => (
                <li key={i} className="flex">
                  <code className="font-mono text-sm bg-gray-100 dark:bg-dark-card px-2 py-1 rounded mr-3 text-red-500 dark:text-red-400 whitespace-nowrap">{flag.flag}</code>
                  <span className="text-sm text-gray-600 dark:text-dark-text-secondary">{flag.description}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Best Use Case">
             <p className="text-gray-600 dark:text-dark-text-secondary">{tool.useCase}</p>
          </Section>

          <Section title="Bug Bounty Scenario">
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 dark:text-blue-300 italic">{tool.scenario}</p>
            </div>
          </Section>

          <Section title="Sample Output">
             <CodeBlock code={tool.outputSample} language="text" />
          </Section>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section>
    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">{title}</h3>
    {children}
  </section>
);

export default ToolDetailModal;
