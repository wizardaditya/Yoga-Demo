import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SanskritTooltipProps {
  term: string;
  meaning: string;
}

export default function SanskritTooltip({ term, meaning }: SanskritTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative inline-block">
      <span
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="border-b-2 border-dotted border-saffron cursor-help"
      >
        {term}
      </span>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2 z-50 pointer-events-none"
          >
            <div className="bg-cream shadow-lg rounded-lg px-4 py-2 whitespace-nowrap border border-border-default">
              <p className="font-body text-sm text-text-dark">
                {meaning}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
