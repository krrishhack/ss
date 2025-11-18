import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Wrench, BookCopy, FileText, User, LogOut, ChevronLeft, Menu, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sidebarVariants = {
    open: { width: '16rem' },
    closed: { width: '4.5rem' },
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-10 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        variants={sidebarVariants}
        animate={isOpen ? 'open' : 'closed'}
        initial={false}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`fixed lg:relative h-full bg-white dark:bg-dark-bg flex flex-col border-r border-gray-200 dark:border-dark-border z-20`}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-dark-border flex items-center justify-between">
          <div className={`flex items-center gap-3 overflow-hidden ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
            <img src="https://drive.google.com/uc?export=view&id=1xMF-sFJbOwLk6QHkrchImQL4gvUtUaTb" alt="KrrishSec Logo" className="w-8 h-8 flex-shrink-0" />
            <h1 className="text-xl font-bold text-gray-800 dark:text-dark-text whitespace-nowrap">KrrishSec v2</h1>
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="p-1 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-bg-secondary">
            {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <NavItem icon={<LayoutDashboard />} label="Tools Hub" to="/" isOpen={isOpen} />
          <NavItem icon={<Wrench />} label="Methodology" to="/methodology" isOpen={isOpen} />
          <NavItem icon={<BookCopy />} label="Articles" to="/articles" isOpen={isOpen} />
          <NavItem icon={<FileText />} label="My Articles" to="/my-articles" isOpen={isOpen} />
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-dark-border space-y-2">
          <NavItem icon={<User />} label="About Me" to="/about" isOpen={isOpen} />
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-dark-text-secondary hover:bg-gray-100 dark:hover:bg-dark-bg-secondary"
          >
            {theme === 'light' ? <Moon size={20} className="flex-shrink-0" /> : <Sun size={20} className="flex-shrink-0" />}
            {isOpen && <span className="flex-1 text-left">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>}
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-red-500 rounded-lg hover:bg-red-100 dark:hover:bg-red-500/10"
          >
            <LogOut size={20} className="flex-shrink-0" />
            {isOpen && <span className="flex-1 text-left font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
  isOpen: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, to, isOpen }) => {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      title={label}
      className={({ isActive }) => `
        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
        ${isActive
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-gray-700 dark:text-dark-text-secondary hover:bg-gray-100 dark:hover:bg-dark-bg-secondary'
        }
      `}
    >
      {React.cloneElement(icon as React.ReactElement, { size: 20, className: 'flex-shrink-0' })}
      {isOpen && <span className="flex-1 text-left">{label}</span>}
    </NavLink>
  );
};

export default Sidebar;
