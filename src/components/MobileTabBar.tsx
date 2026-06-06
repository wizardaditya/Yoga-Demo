import { Link, useLocation } from 'react-router-dom';
import { Home, Activity, Calendar, PlusCircle, Menu } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MobileTabBar() {
  const location = useLocation();
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const mainTabs = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/classes', label: 'Classes', icon: Activity },
    { path: '/schedule', label: 'Schedule', icon: Calendar },
    { path: '/book', label: 'Book', icon: PlusCircle },
    { path: '/more', label: 'More', icon: Menu },
  ];

  const moreTabs = [
    { path: '/instructors', label: 'Instructors', icon: Home },
    { path: '/memberships', label: 'Memberships', icon: Home },
    { path: '/blog', label: 'Blog', icon: Home },
    { path: '/contact', label: 'Contact', icon: Home },
  ];

  const handleMoreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMoreMenuOpen(!moreMenuOpen);
  };

  return (
    <>
      {/* More Menu Overlay */}
      <AnimatePresence>
        {moreMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMoreMenuOpen(false)}
            className="fixed inset-0 bg-black/40 z-30 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* More Menu */}
      <AnimatePresence>
        {moreMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 right-4 bg-cream shadow-lg rounded-lg p-4 z-40 md:hidden"
          >
            <div className="space-y-2">
              {moreTabs.map((tab) => (
                <Link
                  key={tab.path}
                  to={tab.path}
                  onClick={() => setMoreMenuOpen(false)}
                  className="block px-4 py-2 font-body text-sm text-text-dark hover:bg-saffron-light rounded transition-colors"
                >
                  {tab.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-cream border-t border-border-default z-20 flex md:hidden">
        <nav className="w-full flex items-center justify-around">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const active = tab.path === '/more' ? moreMenuOpen : isActive(tab.path);

            return (
              <Link
                key={tab.path}
                to={tab.path === '/more' ? '#' : tab.path}
                onClick={(e) => tab.path === '/more' && handleMoreClick(e)}
                className={`flex-1 flex flex-col items-center justify-center py-3 px-2 transition-colors ${
                  active
                    ? 'text-saffron'
                    : 'text-text-muted hover:text-text-dark'
                }`}
              >
                <Icon size={24} />
                <span className="text-xs font-body mt-1">{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Spacer for tab bar */}
      <div className="h-20 md:hidden" />
    </>
  );
}
