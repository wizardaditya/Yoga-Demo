import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Check } from 'lucide-react';
import { retreats } from '../data/retreats';
import { instructors } from '../data/instructors';
import { studioInfo } from '../data/studio';
import LotusDivider from '../components/LotusDivider';
import BookingDrawer from '../components/BookingDrawer';

const RETREAT_IMAGES: Record<string, string> = {
  'coorg-retreat': 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=700&q=75&fit=crop',
  'rishikesh-journey': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&q=75&fit=crop',
  'womens-wellness': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=75&fit=crop',
  'pranayama-masterclass': 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=700&q=75&fit=crop',
  'full-moon-meditation': 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=700&q=75&fit=crop',
};

type FilterType = 'all' | 'upcoming' | 'retreats' | 'workshops' | 'events';

export default function RetreatsPage() {
  const [filter, setFilter] = useState<FilterType>('upcoming');
  const [selectedRetreat, setSelectedRetreat] = useState<string | null>(null);
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);

  const filteredRetreats = retreats.filter((retreat) => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return new Date(retreat.date) > new Date();
    if (filter === 'retreats') return retreat.type === 'retreat';
    if (filter === 'workshops') return retreat.type === 'workshop';
    if (filter === 'events') return retreat.type === 'event';
    return true;
  });

  const isStartingSoon = (date: string) => {
    const retreatDate = new Date(date);
    const today = new Date();
    const daysUntil = (retreatDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return daysUntil < 7 && daysUntil >= 0;
  };

  const getInstructorName = (slug: string) => {
    const instructor = instructors.find((i) => i.slug === slug);
    return instructor ? instructor.name : slug;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1400&q=80&fit=crop"
            alt="Retreats and workshops"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-text-dark/70 via-text-dark/40 to-white" />
        </div>
        <div className="relative max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-white mb-6">
              Go deeper. Go further.
            </h1>
            <p className="text-xl text-white/85 max-w-2xl mx-auto">
              Transform your practice with immersive retreats, workshops, and special events designed to deepen your connection with yoga and yourself.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-20 bg-white border-b border-border-default z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 sm:gap-4 overflow-x-auto py-4 scrollbar-hide">
            {(['all', 'upcoming', 'retreats', 'workshops', 'events'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full font-body whitespace-nowrap transition-all ${
                  filter === tab
                    ? 'bg-saffron text-white'
                    : 'bg-cream text-text-dark hover:bg-cream-dark'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Retreats Grid */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          {filteredRetreats.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-text-muted">No events found for this filter.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRetreats.map((retreat) => (
                <motion.div
                  key={retreat.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="card-studio overflow-hidden flex flex-col group"
                >
                  {/* Card Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={RETREAT_IMAGES[retreat.slug] || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700&q=75&fit=crop'}
                      alt={retreat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-text-dark/40 to-transparent" />
                    {isStartingSoon(retreat.date) && (
                      <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-ui font-bold px-2 py-1 rounded-full animate-pulse">
                        Starting Soon!
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3">
                      <span className={`text-xs font-ui font-bold px-2 py-1 rounded-full ${
                        retreat.type === 'retreat' ? 'bg-saffron text-white' :
                        retreat.type === 'workshop' ? 'bg-sage text-white' :
                        'bg-blue-500 text-white'
                      }`}>
                        {retreat.type.charAt(0).toUpperCase() + retreat.type.slice(1)}
                      </span>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="p-4 flex gap-2 flex-wrap border-b border-border-default">
                    <div className="inline-flex items-center gap-1 px-3 py-1 bg-saffron/10 text-saffron rounded-full text-sm font-ui">
                      <Calendar size={14} />
                      {retreat.duration}
                    </div>
                    <div className="inline-flex items-center gap-1 px-3 py-1 bg-sage/10 text-sage rounded-full text-sm font-ui">
                      <MapPin size={14} />
                      {retreat.location}
                    </div>
                    {isStartingSoon(retreat.date) && (
                      <div className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-ui animate-pulse">
                        Starting soon!
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col gap-4">
                    <h3 className="font-display text-xl text-text-dark group-hover:text-saffron transition-colors">
                      {retreat.title}
                    </h3>

                    {/* Instructors */}
                    <div className="flex flex-wrap gap-2">
                      {retreat.leadInstructors.map((slug) => (
                        <span key={slug} className="text-sm text-text-muted font-body">
                          {getInstructorName(slug)}
                        </span>
                      ))}
                    </div>

                    {/* Spots Left */}
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <Users size={16} />
                      {retreat.spotsLeft} of {retreat.capacity} spots left
                    </div>

                    {/* Description */}
                    <p className="text-text-muted font-body text-sm line-clamp-2">
                      {retreat.description.split('\n')[0]}
                    </p>

                    {/* Inclusions */}
                    <div className="space-y-2">
                      <p className="text-sm font-ui text-text-dark font-semibold">Includes:</p>
                      <ul className="space-y-1">
                        {retreat.inclusions.slice(0, 3).map((inclusion, idx) => (
                          <li key={idx} className="flex gap-2 text-sm text-text-muted font-body">
                            <Check size={14} className="text-saffron flex-shrink-0 mt-0.5" />
                            <span>{inclusion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price & CTA */}
                    <div className="pt-4 border-t border-border-default mt-auto">
                      <p className="text-2xl font-display text-saffron mb-4">₹{retreat.price.toLocaleString()}</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedRetreat(retreat.slug);
                            setBookingDrawerOpen(true);
                          }}
                          className={`flex-1 py-2 px-4 btn-primary rounded-lg text-sm font-ui transition-all ${
                            isStartingSoon(retreat.date) ? 'animate-pulse' : ''
                          }`}
                        >
                          {isStartingSoon(retreat.date) ? 'Book Now!' : 'Book Retreat'}
                        </button>
                        <button className="flex-1 py-2 px-4 btn-secondary rounded-lg text-sm font-ui">
                          Enquire
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <LotusDivider />

      {/* Call to Action */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-display text-text-dark mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-text-muted mb-6">
            Reach out to us directly. Our team can help you find the perfect retreat or create a custom experience.
          </p>
          <a
            href={`https://wa.me/${studioInfo.whatsapp.replace(/[^\d]/g, '')}?text=Hi, I'd like to inquire about retreats`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-3 px-8 btn-primary rounded-lg font-ui"
          >
            Contact Us on WhatsApp
          </a>
        </div>
      </section>

      {/* Booking Drawer */}
      <BookingDrawer
        isOpen={bookingDrawerOpen}
        onClose={() => {
          setBookingDrawerOpen(false);
          setSelectedRetreat(null);
        }}
        classSlug={selectedRetreat || undefined}
      />
    </div>
  );
}
