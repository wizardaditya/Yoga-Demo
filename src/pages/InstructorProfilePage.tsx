import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Globe } from 'lucide-react';
import { instructors } from '../data/instructors';
import { yogaClasses } from '../data/classes';
import Breadcrumbs from '../components/Breadcrumbs';
import LotusDivider from '../components/LotusDivider';
import BookingDrawer from '../components/BookingDrawer';
import { useState } from 'react';

const INSTRUCTOR_IMAGES: Record<string, string> = {
  'dr-ramesh-joshi': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80&fit=crop&crop=face',
  'ananya-sharma': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80&fit=crop&crop=face',
  'priya-nair': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80&fit=crop&crop=face',
  'vikram-mehta': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80&fit=crop&crop=face',
  'sunita-agarwal': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80&fit=crop&crop=face',
};

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&q=75&fit=crop',
];

export default function InstructorProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);

  const instructor = instructors.find((i) => i.slug === slug);

  if (!instructor) {
    return (
      <div className="min-h-96 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="font-display text-3xl font-bold text-text-dark">Instructor Not Found</h1>
          <p className="font-body text-text-muted">The instructor you're looking for doesn't exist.</p>
        </motion.div>
      </div>
    );
  }

  const instructorClasses = yogaClasses.filter((c) =>
    instructor.classesSlugs.includes(c.slug)
  );

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Instructors', href: '/instructors' },
          { label: instructor.name },
        ]}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        {/* Profile Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Real Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative w-56 h-56">
              {/* Decorative rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-saffron/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-saffron/10"
              />
              {/* Photo */}
              <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-saffron shadow-xl">
                <img
                  src={INSTRUCTOR_IMAGES[instructor.slug] || `https://ui-avatars.com/api/?name=${encodeURIComponent(instructor.name)}&background=C56B1A&color=fff&size=224`}
                  alt={instructor.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div>
              <h1 className="font-display text-5xl font-bold text-text-dark mb-4">
                {instructor.name}
              </h1>

              {/* Certifications */}
              <div className="flex flex-wrap gap-2 mb-4">
                {instructor.certification.map((cert, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-3 py-1 bg-saffron-light text-text-dark text-sm font-body font-semibold rounded-full border border-saffron"
                  >
                    {cert}
                  </span>
                ))}
              </div>

              {/* Philosophy Quote */}
              <p className="font-body text-lg text-text-muted italic border-l-4 border-saffron pl-4 py-2">
                "{instructor.philosophy}"
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-saffron-light rounded-lg">
                <p className="font-display text-2xl font-bold text-saffron">
                  {instructor.yearsTeaching}+
                </p>
                <p className="font-body text-sm text-text-dark">Years Teaching</p>
              </div>
              <div className="text-center p-4 bg-sage-light rounded-lg">
                <p className="font-display text-2xl font-bold text-sage">
                  {instructor.specializations.length}
                </p>
                <p className="font-body text-sm text-text-dark">Specializations</p>
              </div>
              <div className="text-center p-4 bg-gold/20 rounded-lg">
                <p className="font-display text-2xl font-bold text-gold">
                  {instructor.languages.length}
                </p>
                <p className="font-body text-sm text-text-dark">Languages</p>
              </div>
            </div>

            {/* Languages */}
            <div className="flex items-start gap-3">
              <Globe size={20} className="text-saffron flex-shrink-0 mt-1" />
              <div>
                <p className="font-body font-semibold text-text-dark">Languages</p>
                <p className="font-body text-text-muted">{instructor.languages.join(', ')}</p>
              </div>
            </div>

            {/* Book Button */}
            <button
              onClick={() => setBookingDrawerOpen(true)}
              className="btn-primary w-full py-4 rounded-lg font-display font-bold text-lg transition-all"
            >
              Book a Class
            </button>
          </motion.div>
        </div>

        <LotusDivider />

        {/* My Journey */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark">My Journey</h2>
          <div className="prose prose-sm space-y-4">
            {instructor.journey.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="font-body text-base text-text-muted leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.section>

        <LotusDivider />

        {/* Training & Education */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark">Training & Education</h2>

          <div className="space-y-6">
            {instructor.education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
                className="flex gap-6"
              >
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-saffron mt-1"></div>
                  {idx < instructor.education.length - 1 && (
                    <div className="w-1 h-20 bg-gradient-to-b from-saffron to-transparent"></div>
                  )}
                </div>

                {/* Content */}
                <div className="pb-6">
                  <p className="font-display text-lg font-bold text-text-dark">{edu.title}</p>
                  <p className="font-body text-sm text-text-muted">{edu.institution}</p>
                  <p className="font-body text-sm text-gold font-semibold mt-1">{edu.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <LotusDivider />

        {/* Teaching Style */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark">Teaching Style</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {instructor.teachingStyle.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className="card-studio text-center space-y-4"
              >
                <div className="w-12 h-12 bg-saffron-light rounded-full flex items-center justify-center mx-auto">
                  <span className="font-display text-xl font-bold text-saffron">
                    {idx + 1}
                  </span>
                </div>
                <p className="font-body text-base text-text-dark leading-relaxed">{pillar}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <LotusDivider />

        {/* Classes */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark">Classes</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {instructorClasses.map((yogaClass) => (
              <motion.div
                key={yogaClass.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="card-studio space-y-2"
              >
                <p className="font-display text-lg font-bold text-text-dark">
                  {yogaClass.name}
                </p>
                <p className="font-body text-sm text-text-muted">{yogaClass.shortDescription}</p>
                <div className="flex items-center gap-3 pt-2">
                  <span className="inline-block px-3 py-1 bg-sage-light text-text-dark text-xs font-body font-medium rounded-full border border-sage">
                    {yogaClass.level}
                  </span>
                  <span className="inline-block px-3 py-1 bg-saffron-light text-text-dark text-xs font-body font-medium rounded-full border border-saffron">
                    {yogaClass.duration} min
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <LotusDivider />

        {/* Student Reviews */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark">Student Reviews</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {instructor.reviews.map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + idx * 0.1 }}
                className="card-studio space-y-4"
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-gold text-gold"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-body text-base text-text-muted leading-relaxed">
                  "{review.text}"
                </p>

                {/* Student Info */}
                <div className="pt-2 border-t border-border-default">
                  <p className="font-body font-semibold text-text-dark">{review.name}</p>
                  <p className="font-body text-xs text-text-muted">
                    Student for {review.duration}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <LotusDivider />

        {/* Gallery */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark">Gallery</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((src, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer"
              >
                <img
                  src={src}
                  alt={`${instructor.name} - Gallery photo ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </motion.div>

      <BookingDrawer isOpen={bookingDrawerOpen} onClose={() => setBookingDrawerOpen(false)} />
    </>
  );
}
