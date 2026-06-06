import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { instructors } from '../data/instructors';
import Breadcrumbs from '../components/Breadcrumbs';
import LotusDivider from '../components/LotusDivider';
import BookingDrawer from '../components/BookingDrawer';

const INSTRUCTOR_IMAGES: Record<string, string> = {
  'dr-ramesh-joshi': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80&fit=crop&crop=face',
  'ananya-sharma': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&fit=crop&crop=face',
  'priya-nair': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&fit=crop&crop=face',
  'vikram-mehta': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&fit=crop&crop=face',
  'sunita-agarwal': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80&fit=crop&crop=face',
};

export default function InstructorsPage() {
  const [specializationFilter, setSpecializationFilter] = useState<string>('');
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);

  const uniqueSpecializations = useMemo(() => {
    const specializations = new Set<string>();
    instructors.forEach((instructor) => {
      instructor.specializations.forEach((spec) => {
        specializations.add(spec);
      });
    });
    return Array.from(specializations).sort();
  }, []);

  const filteredInstructors = useMemo(() => {
    if (!specializationFilter) return instructors;
    return instructors.filter((instructor) =>
      instructor.specializations.includes(specializationFilter)
    );
  }, [specializationFilter]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <Breadcrumbs items={[{ label: 'Instructors' }]} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-text-dark leading-tight">
            Learn from lineage-holders
          </h1>
          <p className="font-body text-lg text-text-muted max-w-2xl mx-auto">
            Our experienced yoga teachers bring deep knowledge, authentic practice, and genuine care
            to every class. Each instructor carries their own unique journey and lineage in yoga.
          </p>
        </div>

        <LotusDivider />

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row items-center gap-4 max-w-2xl mx-auto"
        >
          <label className="font-body font-medium text-text-dark">Filter by Specialization:</label>
          <select
            value={specializationFilter}
            onChange={(e) => setSpecializationFilter(e.target.value)}
            className="flex-1 px-4 py-2 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
          >
            <option value="">All Specializations</option>
            {uniqueSpecializations.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </motion.div>

        {/* Instructors Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredInstructors.map((instructor) => (
            <motion.div
              key={instructor.slug}
              variants={item}
              className="card-studio space-y-6"
            >
              {/* Instructor Image - Real Photo */}
              <div className="flex justify-center">
                <div className="relative w-32 h-32">
                  {/* Decorative ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border-2 border-saffron/20 opacity-50"
                  />
                  {/* Photo */}
                  <div className="absolute inset-1 rounded-full overflow-hidden border-3 border-saffron shadow-lg">
                    <img
                      src={INSTRUCTOR_IMAGES[instructor.slug] || `https://ui-avatars.com/api/?name=${encodeURIComponent(instructor.name)}&background=C56B1A&color=fff&size=128`}
                      alt={instructor.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Instructor Info */}
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-text-dark text-center">
                  {instructor.name}
                </h3>

                {/* Certification Badges */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {instructor.certification.map((cert, idx) => (
                    <span
                      key={idx}
                      className="inline-block px-3 py-1 bg-saffron-light text-text-dark text-xs font-body font-semibold rounded-full border border-saffron"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                {/* Specializations */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {instructor.specializations.map((spec, idx) => (
                    <span
                      key={idx}
                      className="inline-block px-3 py-1 bg-sage-light text-text-dark text-xs font-body font-medium rounded-full border border-sage"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-center gap-6 py-3 border-y border-border-default">
                  <div className="text-center">
                    <p className="font-display text-xl font-bold text-saffron">
                      {instructor.yearsTeaching}+
                    </p>
                    <p className="font-body text-xs text-text-muted">Years</p>
                  </div>
                  <div className="text-center">
                    <p className="font-display text-xl font-bold text-saffron">
                      {instructor.languages.length}
                    </p>
                    <p className="font-body text-xs text-text-muted">Languages</p>
                  </div>
                </div>

                {/* Training */}
                <p className="font-body text-sm text-text-muted text-center">
                  {instructor.training}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Link
                  to={`/instructors/${instructor.slug}`}
                  className="btn-primary flex-1 text-center px-4 py-2 rounded-lg font-body font-bold transition-all"
                >
                  View Profile
                </Link>
                <button
                  onClick={() => setBookingDrawerOpen(true)}
                  className="btn-secondary flex-1 px-4 py-2 rounded-lg font-body font-bold transition-all"
                >
                  Book a Class
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredInstructors.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-lg text-text-muted">
              No instructors found with that specialization
            </p>
          </div>
        )}
      </motion.div>

      <BookingDrawer isOpen={bookingDrawerOpen} onClose={() => setBookingDrawerOpen(false)} />
    </>
  );
}
