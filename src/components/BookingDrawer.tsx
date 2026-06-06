import { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookingStore } from '../stores/bookingStore';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  classSlug?: string;
}

export default function BookingDrawer({ isOpen, onClose, classSlug }: BookingDrawerProps) {
  const { name, mobile, date, setName, setMobile, setDate, reset } = useBookingStore();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && mobile && date) {
      const classInfo = classSlug ? ` for ${classSlug} class` : '';
      const message = `Booking Request: Name: ${name}, Mobile: ${mobile}, Date: ${date}${classInfo}`;
      const encodedMessage = encodeURIComponent(message);
      window.open(
        `https://wa.me/919876543210?text=${encodedMessage}`,
        '_blank'
      );
      setSubmitted(true);
      setTimeout(() => {
        reset();
        setSubmitted(false);
        onClose();
      }, 1500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full md:w-96 bg-cream z-50 shadow-lg flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border-default">
              <h2 className="font-display text-2xl font-bold text-text-dark">
                Book a Class
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-cream-dark rounded-lg transition-colors"
                aria-label="Close drawer"
              >
                <X size={24} className="text-text-dark" />
              </button>
            </div>

            {/* Form Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-cream"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="font-body text-text-dark text-center">
                    Check your WhatsApp for booking confirmation!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="block font-body text-sm font-medium text-text-dark mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                    />
                  </div>

                  {/* Mobile Input */}
                  <div>
                    <label className="block font-body text-sm font-medium text-text-dark mb-2">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                    />
                  </div>

                  {/* Date Input */}
                  <div>
                    <label className="block font-body text-sm font-medium text-text-dark mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                    />
                  </div>

                  {/* Class Display */}
                  {classSlug && (
                    <div className="p-4 bg-saffron-light rounded-lg border border-saffron">
                      <p className="font-body text-sm text-text-muted mb-1">Class</p>
                      <p className="font-body font-semibold text-text-dark capitalize">
                        {classSlug.replace('-', ' ')}
                      </p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!name || !mobile || !date}
                    className="w-full btn-primary py-3 font-body font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-8"
                  >
                    Confirm via WhatsApp
                  </button>

                  <p className="font-body text-xs text-text-muted text-center">
                    We'll send you a WhatsApp message to confirm your booking
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
