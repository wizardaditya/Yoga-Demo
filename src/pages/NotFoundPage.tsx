import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const LotusSVG = () => (
  <svg width="200" height="200" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto">
    <circle cx="16" cy="16" r="4" fill="currentColor" />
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

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl"
      >
        {/* Lotus Illustration */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="text-saffron mb-8"
        >
          <LotusSVG />
        </motion.div>

        {/* 404 Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <h1 className="text-7xl sm:text-8xl font-display text-saffron mb-2">404</h1>
          <h2 className="text-3xl sm:text-4xl font-display text-text-dark">This path leads nowhere</h2>
        </motion.div>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-text-muted font-body mb-8"
        >
          Let's find your way back. Just as in yoga, when we lose our way, we return to the breath and find our center again.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all text-lg"
          >
            Return to the studio
            <ArrowRight size={20} />
          </Link>
        </motion.div>

        {/* Additional Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 flex flex-wrap gap-6 justify-center"
        >
          {[
            { label: 'Home', href: '/' },
            { label: 'Schedule', href: '/schedule' },
            { label: 'Classes', href: '/classes' },
            { label: 'Blog', href: '/blog' }
          ].map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-saffron hover:text-saffron-dark font-ui transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
