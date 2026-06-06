import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import LotusDivider from '../components/LotusDivider';
import { yogaClasses } from '../data/classes';

const CLASS_IMAGES: Record<string, string> = {
  'hatha-yoga': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=75&fit=crop',
  'vinyasa-flow': 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=500&q=75&fit=crop',
  'ashtanga-yoga': 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=500&q=75&fit=crop',
  'yin-yoga': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=75&fit=crop',
  'kundalini-yoga': 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=500&q=75&fit=crop',
  'power-yoga': 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=500&q=75&fit=crop',
  'prenatal-yoga': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=75&fit=crop',
  'restorative-yoga': 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=500&q=75&fit=crop',
  'yoga-nidra': 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=500&q=75&fit=crop',
  'aerial-yoga': 'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=500&q=75&fit=crop',
  'kids-yoga': 'https://images.unsplash.com/photo-1596496050827-8299e0220de1?w=500&q=75&fit=crop',
  'therapeutic-yoga': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=75&fit=crop',
};

function ClassesPage() {
  const [filter, setFilter] = useState<string>('All');

  const levels = ['All', 'Beginner', 'All Levels', 'Intermediate', 'Intermediate-Advanced', 'Advanced'];

  const filterClasses = (classes: typeof yogaClasses) => {
    if (filter === 'All') return classes;
    return classes.filter((c) => c.level === filter);
  };

  const filteredClasses = filterClasses(yogaClasses);

  const getLevelBadgeClass = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'badge-beginner';
      case 'All Levels':
        return 'badge-all';
      case 'Intermediate':
      case 'Intermediate-Advanced':
        return 'badge-intermediate';
      case 'Advanced':
        return 'badge-advanced';
      default:
        return 'badge-all';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-cream to-cream-dark">
        <div className="container-studio text-center">
          <h1 className="text-5xl lg:text-6xl font-display font-bold text-text-dark mb-6">Our Classes</h1>
          <LotusDivider className="justify-center" />
          <p className="max-w-2xl mx-auto text-lg text-text-muted font-body">
            Explore our complete range of yoga styles, each designed to serve different needs, levels, and goals. Whether you're seeking strength, flexibility, relaxation, or spiritual transformation, we have the perfect class for you.
          </p>
        </div>
      </section>

      {/* Classes Section */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`px-6 py-2 rounded-full font-ui font-semibold transition-all ${
                  filter === level ? 'btn-primary' : 'btn-ghost'
                }`}
              >
                {level === 'All' ? 'All Classes' : level}
              </button>
            ))}
          </div>

          {/* Results Counter */}
          <p className="text-center text-text-muted font-body mb-8">
            Showing <span className="font-semibold text-text-dark">{filteredClasses.length}</span> class{filteredClasses.length !== 1 ? 'es' : ''}
          </p>

          {/* Class Cards Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredClasses.map((yogaClass) => (
                <motion.div key={yogaClass.slug} variants={itemVariants} className="card-studio overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col p-0">
                  {/* Card Image */}
                  <div className="relative h-44 overflow-hidden flex-shrink-0">
                    <img
                      src={CLASS_IMAGES[yogaClass.slug] || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=75&fit=crop'}
                      alt={yogaClass.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3">
                      <span className={`badge-${getLevelBadgeClass(yogaClass.level)} shadow-sm`}>{yogaClass.level}</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    {/* Class Name */}
                    <h3 className="text-xl font-display font-bold text-text-dark mb-3">{yogaClass.name}</h3>

                    {/* Duration */}
                    <div className="flex items-center gap-2 mb-4 text-sm text-text-muted font-body">
                      <Clock size={16} className="text-saffron" />
                      <span>{yogaClass.duration} minutes</span>
                      <span className="text-border-default">·</span>
                      <span>₹{yogaClass.price}/class</span>
                    </div>

                    {/* Description */}
                    <p className="text-text-muted font-body text-sm mb-6 flex-1">{yogaClass.shortDescription}</p>

                    {/* What You Gain */}
                    <div className="mb-5 pb-5 border-t border-border-default">
                      <p className="text-xs font-ui font-bold text-text-dark mb-3 uppercase tracking-wide mt-4">What You Gain</p>
                      <ul className="space-y-2">
                        {yogaClass.whatYouGain.slice(0, 3).map((gain, idx) => (
                          <li key={idx} className="flex gap-2 text-xs text-text-muted font-body">
                            <span className="text-saffron flex-shrink-0 mt-0.5">•</span>
                            <span>{gain}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Link */}
                    <Link to={`/classes/${yogaClass.slug}`} className="flex items-center gap-2 text-saffron font-ui font-semibold hover:gap-3 transition-all mt-auto text-sm">
                      Explore Class <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty State */}
          {filteredClasses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-text-muted font-body mb-4">No classes found for the selected level.</p>
              <button onClick={() => setFilter('All')} className="btn-primary">
                View All Classes
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Class Types Info */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-dark mb-4">Understanding Our Levels</h2>
            <LotusDivider className="justify-center" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="card-studio p-8">
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-3">
                <span className="text-3xl">🌱</span> Beginner
              </h3>
              <p className="text-text-muted font-body mb-4">Perfect for those new to yoga or returning after a long break. These classes focus on fundamental postures, proper alignment, and building a strong foundation.</p>
              <ul className="space-y-2 text-sm text-text-muted font-body">
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>No prior experience needed</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Detailed alignment cues</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Slower pace for understanding</span>
                </li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card-studio p-8">
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-3">
                <span className="text-3xl">🌍</span> All Levels
              </h3>
              <p className="text-text-muted font-body mb-4">These versatile classes welcome everyone from beginners to advanced practitioners. Instructors provide modifications and variations so each student can practice at their level.</p>
              <ul className="space-y-2 text-sm text-text-muted font-body">
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Accessible to everyone</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Built-in modifications</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Inclusive community feel</span>
                </li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-studio p-8">
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-3">
                <span className="text-3xl">🔥</span> Intermediate
              </h3>
              <p className="text-text-muted font-body mb-4">For students with some yoga experience. These classes move at a brisker pace with more complex sequencing and longer holds.</p>
              <ul className="space-y-2 text-sm text-text-muted font-body">
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Some yoga experience needed</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Dynamic sequences</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Increased intensity</span>
                </li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card-studio p-8">
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-3">
                <span className="text-3xl">⚡</span> Intermediate-Advanced
              </h3>
              <p className="text-text-muted font-body mb-4">For experienced practitioners seeking challenge and depth. These classes include advanced variations and require solid foundational knowledge.</p>
              <ul className="space-y-2 text-sm text-text-muted font-body">
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Consistent practice required</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Advanced variations offered</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Higher intensity & complexity</span>
                </li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card-studio p-8">
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-3">
                <span className="text-3xl">✨</span> Advanced
              </h3>
              <p className="text-text-muted font-body mb-4">For dedicated practitioners with years of practice. These classes explore the deepest aspects of yoga including challenging inversions and advanced techniques.</p>
              <ul className="space-y-2 text-sm text-text-muted font-body">
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Years of experience needed</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Challenging poses</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Deep practice exploration</span>
                </li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card-studio p-8">
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-3">
                <span className="text-3xl">🏥</span> Therapeutic
              </h3>
              <p className="text-text-muted font-body mb-4">Specially designed for healing specific health conditions. These personalized classes address particular concerns with evidence-based practices.</p>
              <ul className="space-y-2 text-sm text-text-muted font-body">
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Condition-specific</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Medical backing</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-saffron">✓</span>
                  <span>Personalized approach</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-saffron">
        <div className="container-studio text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">Ready to Start Your Practice?</h2>
          <p className="text-white/90 font-body text-lg mb-8 max-w-2xl mx-auto">Choose a class that speaks to you and begin your transformation today.</p>
          <Link to="/" className="inline-flex items-center gap-2 bg-white text-saffron font-ui font-bold px-8 py-3 rounded-lg hover:bg-cream transition">
            Book Your Free Class <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default ClassesPage;
