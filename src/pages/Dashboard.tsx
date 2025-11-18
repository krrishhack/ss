import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Share2, Network, Link as LinkIcon, ShieldCheck, BookCopy, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const tools = [
    {
      icon: <Share2 />,
      title: "Social Media Finder",
      description: "Extract social links from any domain.",
      path: "/social",
      color: "blue"
    },
    {
      icon: <Network />,
      title: "Subdomain Finder",
      description: "Discover subdomains and check their status.",
      path: "/subdomain",
      color: "green"
    },
    {
      icon: <LinkIcon />,
      title: "URL Extractor",
      description: "Extract all URLs from a webpage.",
      path: "/url",
      isComingSoon: true,
      color: "yellow"
    },
    {
      icon: <ShieldCheck />,
      title: "WHOIS Lookup",
      description: "Get registration data for a domain.",
      path: "/whois",
      isPremium: true,
      color: "purple"
    },
  ];

  const mainFeatures = [
    {
      icon: <Wrench />,
      title: "Bug Bounty Methodology",
      description: "Explore a library of 70+ security tools with usage, commands, and examples.",
      path: "/methodology",
      color: "red"
    },
    {
      icon: <BookCopy />,
      title: "Bug Bounty Articles",
      description: "Read, write, and share articles about bug hunting techniques and findings.",
      path: "/articles",
      color: "indigo"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div>
      <h1 className="page-header">Tools Hub</h1>
      <p className="page-subheader">Your all-in-one open-source intelligence and security toolkit.</p>

      <div className="space-y-12">
        {/* Main Features Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Main Features</h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {mainFeatures.map((feature, index) => (
              <ToolCard key={index} {...feature} onClick={() => navigate(feature.path)} />
            ))}
          </motion.div>
        </div>

        {/* OSINT Tools Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">OSINT & Recon Tools</h2>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {tools.map((tool, index) => (
              <ToolCard key={index} {...tool} onClick={() => navigate(tool.path)} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

interface ToolCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  isComingSoon?: boolean;
  isPremium?: boolean;
  color: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const ToolCard: React.FC<ToolCardProps> = ({ icon, title, description, onClick, isComingSoon, isPremium, color }) => {
  const colorClasses = {
    blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    yellow: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
    purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
    red: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
    indigo: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400",
  };

  return (
    <motion.button 
      onClick={onClick} 
      className="card p-6 text-left hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-dark-bg focus:ring-blue-500"
      variants={cardVariants}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`absolute inset-0 ${colorClasses[color as keyof typeof colorClasses]} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
      {isPremium && <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-lg z-10">PREMIUM</div>}
      {isComingSoon && <div className="absolute top-2 right-2 bg-gray-200 dark:bg-dark-bg-secondary text-gray-600 dark:text-dark-text-secondary text-xs font-bold px-2 py-1 rounded-full">Coming Soon</div>}
      
      <div className="relative z-10">
        <div className={`${colorClasses[color as keyof typeof colorClasses]} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
          {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
        </div>
        <h3 className="text-lg font-bold text-gray-800 dark:text-dark-text">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-dark-text-secondary mt-1">{description}</p>
      </div>
    </motion.button>
  );
};

export default Dashboard;
