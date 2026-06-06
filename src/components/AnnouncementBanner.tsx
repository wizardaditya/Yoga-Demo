import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
  'International Yoga Day — Free classes all day! June 21st',
  '200-Hour TTC — Next batch starts July 5. 4 seats left.',
  '21% off all memberships — June 21st only!',
];

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [visible]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="bg-saffron text-cream py-3 px-4"
      >
        <div className="container-studio mx-auto flex items-center justify-between gap-4">
          <motion.p
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="font-body text-sm text-center flex-1"
          >
            {messages[currentIndex]}
          </motion.p>
          <button
            onClick={() => setVisible(false)}
            className="p-1 hover:bg-saffron-dark rounded transition-colors flex-shrink-0"
            aria-label="Close announcement"
          >
            <X size={18} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
