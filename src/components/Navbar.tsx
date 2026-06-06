import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LotusSVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="4" fill="currentColor" />
    {/* 8 petals */}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const angle = (i * Math.PI * 2) / 8;
      const x2 = 16 + Math.cos(angle) * 12;
      const y2 = 16 + Math.sin(angle) * 12;
      return (
        <ellipse
          key={i}
          cx={x2}
          cy={y2}
          rx="3"
          ry="5"
          fill="currentColor"
          transform={`rotate(${(i * 360) / 8} 16 16)`}
          opacity="0.8"
        />
      );
    })}
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navLinks = [
    { path: '/classes', label: 'Classes' },
    { path: '/schedule', label: 'Schedule' },
    { path: '/instructors', label: 'Instructors' },
    { path: '/teacher-training', label: 'TTC' },
    { path: '/retreats', label: 'Retreats' },
    { path: '/blog', label: 'Blog' },
  ];

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-cream shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container-studio mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="text-saffron">
            <LotusSVG />
          </div>
          <span className="font-display text-2xl font-bold text-text-dark hidden sm:inline">
            Praana
          </span>
        </Link>

        {/* Center: Navigation Links (Desktop Only) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body text-sm font-medium transition-colors ${
                isActive(link.path)
                  ? 'text-saffron underline decoration-saffron underline-offset-4'
                  : 'text-text-dark hover:text-saffron'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right: Buttons (Desktop Only) */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/memberships"
            className="btn-ghost px-4 py-2 font-body text-sm"
          >
            Memberships
          </Link>
          <Link
            to="/contact"
            className="btn-primary px-4 py-2 font-body text-sm"
          >
            Join a Free Class
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-text-dark"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-saffron text-cream z-30 top-16 md:hidden"
          >
            <div className="container-studio mx-auto px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-display text-3xl font-bold transition-colors ${
                    isActive(link.path)
                      ? 'text-cream-dark'
                      : 'text-cream hover:text-cream-dark'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-cream/20 pt-6 flex flex-col gap-3">
                <Link
                  to="/memberships"
                  className="btn-secondary px-4 py-2 font-body text-sm text-center"
                >
                  Memberships
                </Link>
                <Link
                  to="/contact"
                  className="bg-cream text-saffron px-4 py-2 font-body text-sm font-bold text-center rounded-lg"
                >
                  Join a Free Class
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
