import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Flame,
  Wind,
  Sparkles,
  Users,
  Calendar,
  Award,
  MessageCircle,
  ArrowRight,
  Star,
  Wifi,
  Heart,
  Zap,
  Shield,
  Leaf,
  Eye,
  Clock,
  Play,
} from 'lucide-react';
import LotusDivider from '../components/LotusDivider';
import BookingDrawer from '../components/BookingDrawer';
import { yogaClasses } from '../data/classes';
import { instructors } from '../data/instructors';
import { weeklySchedule } from '../data/schedule';
import { testimonials } from '../data/testimonials';
import { blogPosts } from '../data/blog';
import { studioInfo } from '../data/studio';

// Real Unsplash images for yoga
const HERO_IMAGE = 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900&q=80&fit=crop';
const CLASS_IMAGES: Record<string, string> = {
  'hatha-yoga': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=75&fit=crop',
  'vinyasa-flow': 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=600&q=75&fit=crop',
  'ashtanga-yoga': 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600&q=75&fit=crop',
  'yin-yoga': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=75&fit=crop',
  'kundalini-yoga': 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=75&fit=crop',
  'power-yoga': 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=600&q=75&fit=crop',
  'prenatal-yoga': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=75&fit=crop',
  'restorative-yoga': 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=75&fit=crop',
  'yoga-nidra': 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&q=75&fit=crop',
  'aerial-yoga': 'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=600&q=75&fit=crop',
  'kids-yoga': 'https://images.unsplash.com/photo-1596496050827-8299e0220de1?w=600&q=75&fit=crop',
  'therapeutic-yoga': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=75&fit=crop',
};

const INSTRUCTOR_IMAGES: Record<string, string> = {
  'dr-ramesh-joshi': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80&fit=crop&crop=face',
  'ananya-sharma': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80&fit=crop&crop=face',
  'priya-nair': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80&fit=crop&crop=face',
  'vikram-mehta': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80&fit=crop&crop=face',
  'sunita-agarwal': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80&fit=crop&crop=face',
};

const INSTAGRAM_IMAGES = [
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=400&q=75&fit=crop',
  'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=400&q=75&fit=crop',
];

const philosophyItems = [
  { title: 'Asana', description: 'Physical postures that build strength, flexibility, and body awareness', icon: Flame },
  { title: 'Pranayama', description: 'Breathing techniques that enhance vitality and calm the mind', icon: Wind },
  { title: 'Dhyana', description: 'Meditation practices that deepen inner peace and consciousness', icon: Sparkles },
];

const howItWorks = [
  { step: 1, title: 'Explore Classes', description: 'Browse our diverse yoga styles and find what resonates with you' },
  { step: 2, title: 'Book Your Spot', description: 'Reserve your place in a class that fits your schedule and level' },
  { step: 3, title: 'Transform Your Practice', description: 'Join us on the mat and experience the benefits of consistent practice' },
];

const upsItems = [
  { icon: Award, title: 'Certified Teachers', description: 'All instructors are E-RYT certified with extensive training' },
  { icon: Shield, title: 'Safe Environment', description: 'Thoughtfully designed studio with attention to alignment and safety' },
  { icon: Users, title: 'Supportive Community', description: 'Connect with fellow practitioners on their yoga journey' },
  { icon: Zap, title: 'Proven Results', description: '4.9/5 rating from 740+ students who experienced real transformation' },
  { icon: Leaf, title: 'Holistic Approach', description: 'Combine asana, pranayama, and meditation for complete wellness' },
  { icon: Eye, title: 'Personalized Modifications', description: 'Classes adaptable to all levels from beginners to advanced' },
];

const memberships = [
  {
    name: 'Free Trial',
    price: '₹0',
    period: 'First Class',
    features: ['One complimentary class', 'Meet our teachers', 'No commitment'],
    cta: 'Book Free Class',
  },
  {
    name: 'Monthly Pass',
    price: '₹1,999',
    period: 'per month',
    features: ['Unlimited classes', 'Valid for 30 days', 'Pause anytime', 'Access to all styles'],
    cta: 'Get Monthly Pass',
    popular: true,
  },
  {
    name: 'Quarterly Pass',
    price: '₹4,999',
    period: 'per quarter',
    features: ['Unlimited classes', 'Save ₹1,497', 'Valid for 90 days', 'Priority booking'],
    cta: 'Get Quarterly Pass',
  },
];

function getLevelBadgeClass(level: string) {
  switch (level) {
    case 'Beginner': return 'badge-beginner';
    case 'All Levels': return 'badge-all';
    case 'Intermediate':
    case 'Intermediate-Advanced': return 'badge-intermediate';
    case 'Advanced': return 'badge-advanced';
    default: return 'badge-all';
  }
}

function getDefaultClassImage(slug: string) {
  return CLASS_IMAGES[slug] || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=75&fit=crop';
}

function HomePage() {
  const [filter, setFilter] = useState<string>('All');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedClassSlug, setSelectedClassSlug] = useState<string | undefined>();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const levels = ['All', 'Beginner', 'All Levels', 'Intermediate', 'Intermediate-Advanced', 'Advanced'];
  const filteredClasses = filter === 'All'
    ? yogaClasses.slice(0, 12)
    : yogaClasses.filter((c) => c.level === filter).slice(0, 12);

  const openBooking = (classSlug?: string) => {
    setSelectedClassSlug(classSlug);
    setBookingOpen(true);
  };

  return (
    <>
      <BookingDrawer isOpen={bookingOpen} onClose={() => setBookingOpen(false)} classSlug={selectedClassSlug} />

      {/* ── Hero Section ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Yoga at Praana Studio"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-text-dark/80 via-text-dark/50 to-transparent" />
        </div>

        <div className="relative container-studio grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-24 pb-16">
          {/* Left Column */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-saffron/90 backdrop-blur-sm rounded-full text-sm font-ui font-semibold text-white">
                🕉️ Praana Yoga Studio · Indore
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Where ancient wisdom meets<br />
              <span className="text-saffron-light">your modern life</span>
            </h1>

            <p className="text-lg text-white/85 font-body mb-8 max-w-xl">
              Transform your body, calm your mind, and awaken your spirit through authentic yoga practice with experienced teachers in the heart of Indore.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/classes" className="btn-primary inline-flex items-center justify-center gap-2 text-base px-8 py-4">
                Explore Classes <ArrowRight size={18} />
              </Link>
              <button
                onClick={() => openBooking()}
                className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm text-white font-ui font-semibold px-8 py-4 rounded-lg border border-white/30 hover:bg-white/25 transition text-base"
              >
                Book a Free Trial <Heart size={18} />
              </button>
            </div>

            {/* Trust Row */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl font-bold text-saffron-light">{studioInfo.stats.students}</p>
                <p className="text-sm text-white/70 font-body">Active Students</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-saffron-light">{studioInfo.stats.rating}</p>
                <p className="text-sm text-white/70 font-body">Student Rating</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-saffron-light">{studioInfo.stats.years}</p>
                <p className="text-sm text-white/70 font-body">Years of Excellence</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-saffron-light">{studioInfo.stats.styles}</p>
                <p className="text-sm text-white/70 font-body">Yoga Styles</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column – floating cards */}
          <motion.div
            className="relative h-96 hidden lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <motion.div
              className="absolute top-0 right-0 bg-white/95 backdrop-blur rounded-xl shadow-2xl p-5 w-64"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <Star className="text-saffron" size={20} fill="currentColor" />
                <span className="font-ui font-bold text-text-dark">4.9 / 5 Rating</span>
              </div>
              <p className="text-sm text-text-muted font-body">From {studioInfo.stats.reviews} verified reviews</p>
            </motion.div>

            <motion.div
              className="absolute top-36 left-0 bg-white/95 backdrop-blur rounded-xl shadow-2xl p-5 w-64"
              animate={{ y: [0, 14, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="text-saffron" size={20} />
                <span className="font-ui font-bold text-text-dark">{studioInfo.stats.styles} Yoga Styles</span>
              </div>
              <p className="text-sm text-text-muted font-body">Multiple batches every day</p>
            </motion.div>

            <motion.div
              className="absolute top-72 right-16 bg-white/95 backdrop-blur rounded-xl shadow-2xl p-5 w-64"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 1 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <Wifi className="text-saffron" size={20} />
                <span className="font-ui font-bold text-text-dark">Online + Studio</span>
              </div>
              <p className="text-sm text-text-muted font-body">Practice from anywhere</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs font-body flex flex-col items-center gap-2 animate-bounce">
          <span>Scroll to explore</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 11L2 5h12L8 11z" />
          </svg>
        </div>
      </section>

      {/* ── Philosophy Section ── */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">The Three Pillars of Yoga</h2>
            <LotusDivider className="justify-center" />
            <p className="text-text-muted font-body mt-4 max-w-2xl mx-auto">
              At Praana, we believe in a holistic approach to yoga that balances all dimensions of practice.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {philosophyItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-5">
                    <div className="p-5 bg-saffron-light rounded-full">
                      <Icon className="text-saffron-dark" size={34} />
                    </div>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-text-dark mb-3">{item.title}</h3>
                  <p className="text-text-muted font-body">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Classes Grid ── */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">Find Your Practice</h2>
            <LotusDivider className="justify-center" />
            <p className="text-text-muted font-body mt-4 max-w-2xl mx-auto">
              {studioInfo.stats.styles} styles taught by {studioInfo.stats.instructors} certified instructors across morning and evening batches.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`px-5 py-2 rounded-full font-ui font-semibold text-sm transition-all ${
                  filter === level ? 'btn-primary' : 'btn-ghost border border-saffron/30 hover:border-saffron'
                }`}
              >
                {level === 'All' ? 'All Classes' : level}
              </button>
            ))}
          </div>

          {/* Class Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {filteredClasses.map((yogaClass) => (
              <motion.div
                key={yogaClass.slug}
                variants={itemVariants}
                className="card-studio overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-0"
              >
                {/* Card Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={getDefaultClassImage(yogaClass.slug)}
                    alt={yogaClass.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3">
                    <span className={getLevelBadgeClass(yogaClass.level) + ' shadow-sm'}>
                      {yogaClass.level}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-display font-bold text-text-dark mb-1">{yogaClass.name}</h3>
                  <div className="flex items-center gap-2 mb-3 text-sm text-text-muted font-body">
                    <Clock size={14} className="text-saffron" />
                    <span>{yogaClass.duration} min</span>
                    <span className="text-border-default">·</span>
                    <span>₹{yogaClass.price}/class</span>
                  </div>
                  <p className="text-text-muted font-body text-sm mb-5 line-clamp-2">{yogaClass.shortDescription}</p>
                  <Link
                    to={`/classes/${yogaClass.slug}`}
                    className="flex items-center gap-2 text-saffron font-ui font-semibold text-sm hover:gap-3 transition-all"
                  >
                    View Class <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link to="/classes" className="btn-primary inline-flex items-center gap-2">
              See All {yogaClasses.length} Classes <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">How It Works</h2>
            <LotusDivider className="justify-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.step * 0.1 }}
                className="relative"
              >
                <div className="card-studio p-8 text-center">
                  <div className="w-16 h-16 bg-saffron text-white rounded-full flex items-center justify-center text-3xl font-bold font-display mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-display font-bold text-text-dark mb-3">{item.title}</h3>
                  <p className="text-text-muted font-body">{item.description}</p>
                </div>
                {item.step < 3 && (
                  <div className="hidden md:block absolute top-1/4 -right-4 w-8 h-1 bg-saffron-light z-10" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Instructors ── */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">Our Teachers</h2>
            <LotusDivider className="justify-center" />
            <p className="text-text-muted font-body mt-4 max-w-2xl mx-auto">
              Internationally certified instructors with decades of combined experience in classical yoga traditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {instructors.slice(0, 3).map((instructor) => (
              <motion.div
                key={instructor.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card-studio overflow-hidden p-0 hover:shadow-xl transition-shadow"
              >
                {/* Photo */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={INSTRUCTOR_IMAGES[instructor.slug]}
                    alt={instructor.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text-dark/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-display font-bold text-white">{instructor.name}</h3>
                    <p className="text-saffron-light text-sm font-ui font-semibold">{instructor.certification[0]}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-text-muted font-body mb-3">
                    <span className="font-semibold text-text-dark">{instructor.yearsTeaching}+ years</span> teaching · {instructor.specializations.slice(0, 2).join(', ')}
                  </p>
                  <p className="text-sm text-text-muted font-body italic mb-5 line-clamp-3">"{instructor.philosophy}"</p>
                  <Link
                    to={`/instructors/${instructor.slug}`}
                    className="flex items-center gap-2 text-saffron font-ui font-semibold text-sm hover:gap-3 transition-all"
                  >
                    View Profile <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/instructors" className="btn-secondary inline-flex items-center gap-2">
              Meet All {instructors.length} Instructors <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Studio USPs ── */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">Why Choose Praana</h2>
            <LotusDivider className="justify-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upsItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="card-studio p-7"
                >
                  <div className="p-3 bg-saffron-light rounded-lg inline-block mb-4">
                    <Icon className="text-saffron" size={26} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-text-dark mb-2">{item.title}</h3>
                  <p className="text-text-muted font-body text-sm">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Schedule Preview ── */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">This Week's Classes</h2>
            <LotusDivider className="justify-center" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {weeklySchedule.slice(0, 5).map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="card-studio p-5"
              >
                <p className="text-saffron font-ui font-bold text-xs mb-1">{item.day}</p>
                <p className="text-text-dark font-display font-bold mb-1">{item.time}</p>
                <p className="text-text-dark font-body text-sm font-semibold mb-2">{item.className}</p>
                <p className="text-text-muted text-xs font-body mb-4">{item.instructor}</p>
                <div className="flex items-center justify-between pt-3 border-t border-border-default">
                  <span className={`text-xs font-ui font-semibold px-2 py-0.5 rounded-full ${
                    item.availability === 'open' ? 'bg-green-100 text-green-700' :
                    item.availability === 'filling' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {item.availability === 'open' ? '✓ Open' : item.availability === 'filling' ? '⚠ Filling' : '✕ Full'}
                  </span>
                  <button
                    onClick={() => openBooking(item.classSlug)}
                    className="text-saffron font-ui font-semibold text-xs hover:underline"
                  >
                    Book
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/schedule" className="btn-primary inline-flex items-center gap-2">
              Full Weekly Schedule <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Memberships ── */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">Membership Plans</h2>
            <LotusDivider className="justify-center" />
            <p className="text-text-muted font-body mt-4 max-w-xl mx-auto">
              Flexible plans to fit every lifestyle. Start with a free class and upgrade whenever you're ready.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {memberships.map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative rounded-2xl overflow-hidden transition-all ${
                  plan.popular ? 'ring-2 ring-saffron transform lg:scale-105 shadow-2xl bg-cream' : 'card-studio'
                } p-8`}
              >
                {plan.popular && (
                  <div className="absolute top-4 right-4 bg-saffron text-white px-3 py-0.5 rounded-full text-xs font-ui font-bold">
                    POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-display font-bold text-text-dark mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-saffron">{plan.price}</span>
                  <span className="text-text-muted font-body text-sm ml-2">/ {plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-saffron mt-0.5">✓</span>
                      <span className="text-text-muted font-body text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openBooking()}
                  className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/memberships" className="text-saffron font-ui font-semibold hover:underline inline-flex items-center gap-1">
              View All Plans & Pricing <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">What Students Say</h2>
            <LotusDivider className="justify-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 6).map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="card-studio p-7"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-saffron-light flex items-center justify-center flex-shrink-0">
                    <span className="font-display font-bold text-saffron text-sm">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-text-dark text-sm">{testimonial.name}</p>
                    <p className="text-xs text-text-muted">{testimonial.occupation} · {testimonial.city}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <Star key={i} size={14} className="text-saffron" fill="currentColor" />
                  ))}
                </div>
                <p className="text-text-muted font-body text-sm italic mb-4 line-clamp-4">
                  "{testimonial.text}"
                </p>
                <p className="text-xs text-text-muted font-body">
                  <span className="font-semibold">{testimonial.duration}</span> of practice · {testimonial.className}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blog Preview ── */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">Latest from Our Blog</h2>
            <LotusDivider className="justify-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.slice(0, 3).map((post) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card-studio overflow-hidden p-0 hover:shadow-xl transition-shadow group"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-${
                      post.slug === 'hatha-vs-vinyasa' ? '1544367567-0f2fcb009e0b' :
                      post.slug === 'pranayama-for-beginners' ? '1506126613408-eca07ce68773' :
                      post.slug === 'yoga-for-pcod' ? '1518611012118-696072aa579a' :
                      post.slug === 'waking-up-for-yoga' ? '1593811167562-9cef47bfc4d7' :
                      '1571019614242-c5c5dee9f50b'
                    }?w=600&q=75&fit=crop`}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-saffron-light text-saffron-dark rounded-full text-xs font-ui font-semibold mb-3">
                    {post.category}
                  </span>
                  <h3 className="text-base font-display font-bold text-text-dark mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-text-muted font-body text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-border-default">
                    <span className="text-xs text-text-muted font-body">{post.readTime} min read</span>
                    <Link to={`/blog/${post.slug}`} className="text-saffron font-ui font-semibold text-sm hover:underline">
                      Read →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/blog" className="btn-secondary inline-flex items-center gap-2">
              Read All Articles <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Instagram / Studio Life ── */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">Life at Praana</h2>
            <p className="text-text-muted font-body mb-2">Follow us for daily inspiration</p>
            <a
              href={studioInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-saffron font-ui font-semibold text-sm hover:underline"
            >
              @praanayoga.indore
            </a>
            <LotusDivider className="justify-center mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {INSTAGRAM_IMAGES.map((src, idx) => (
              <motion.a
                key={idx}
                href={studioInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="aspect-square overflow-hidden rounded-xl block group"
              >
                <img
                  src={src}
                  alt={`Praana Yoga studio moment ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Video Testimonials placeholder ── */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">Student Stories</h2>
            <LotusDivider className="justify-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Meera's Journey", label: 'Anxiety to Peace', img: 'photo-1544367567-0f2fcb009e0b' },
              { name: "Arun's Recovery", label: 'Back Pain to Freedom', img: 'photo-1571019614242-c5c5dee9f50b' },
              { name: "Sophia's Pregnancy", label: 'Confident Motherhood', img: 'photo-1518611012118-696072aa579a' },
            ].map((video, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative rounded-2xl overflow-hidden cursor-pointer group"
              >
                <img
                  src={`https://images.unsplash.com/${video.img}?w=600&q=75&fit=crop`}
                  alt={video.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text-dark/80 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="text-saffron ml-1" size={24} fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-display font-bold">{video.name}</p>
                  <p className="text-saffron-light text-sm font-ui">{video.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative section-padding overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=1400&q=80&fit=crop"
            alt="Yoga background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-saffron/90" />
        </div>
        <div className="relative container-studio text-center">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            Your practice begins with a single breath
          </h2>
          <p className="text-white/90 font-body text-lg mb-10 max-w-2xl mx-auto">
            Whether you're a complete beginner or an experienced yogi, there's a place for you at Praana. Start your transformation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => openBooking()}
              className="bg-white text-saffron font-ui font-bold px-10 py-4 rounded-lg hover:bg-cream transition inline-flex items-center justify-center gap-2 text-base shadow-lg"
            >
              Book Your Free Class <Heart size={18} />
            </button>
            <a
              href={`https://wa.me/${studioInfo.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 text-white font-ui font-bold px-10 py-4 rounded-lg hover:bg-white/20 transition inline-flex items-center justify-center gap-2 border border-white text-base"
            >
              Chat on WhatsApp <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
