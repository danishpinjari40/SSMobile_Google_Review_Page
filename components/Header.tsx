import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { BrandLogo } from './Logos';

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDark, toggleTheme }) => {
  return (
    <header className="w-full py-1 md:py-6 flex justify-between items-center max-w-4xl mx-auto px-1 md:px-4">
      {/* Brand Logo Container */}
      <div className="bg-white/40 dark:bg-black/20 backdrop-blur-md px-4 py-2 md:px-5 md:py-2.5 rounded-2xl border border-white/30 dark:border-white/10 shadow-sm hover:bg-white/50 transition-colors flex items-center h-10 md:h-auto">
        <BrandLogo />
      </div>

      {/* Theme Toggle */}
      <button 
        onClick={toggleTheme}
        className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-slate-700 shadow-sm text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-all active:scale-95 hover:rotate-12 flex items-center justify-center"
        aria-label="Toggle Dark Mode"
      >
        {isDark ? <Sun className="w-5 h-5 md:w-6 md:h-6" /> : <Moon className="w-5 h-5 md:w-6 md:h-6" />}
      </button>
    </header>
  );
};
