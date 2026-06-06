import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Clock,
  Users,
  DollarSign,
  Heart,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Home,
  BookOpen,
} from 'lucide-react';
import LotusDivider from '../components/LotusDivider';
import BookingDrawer from '../components/BookingDrawer';
import Breadcrumbs from '../components/Breadcrumbs';
import { yogaClasses } from '../data/classes';
import { instructors } from '../data/instructors';
import { weeklySchedule } from '../data/schedule';

function ClassDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [bookingOpen, setBookingOpen] = useState(false);

  const yogaClass = yogaClasses.find((c) => c.slug === slug);

  if (!yogaClass) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold text-text-dark mb-4">Class Not Found</h1>
          <p className="text-text-muted font-body mb-8">The class you're looking for doesn't exist or has been archived.</p>
          <Link to="/classes" className="btn-primary inline-flex items-center gap-2">
            <Home size={18} />
            Back to Classes
          </Link>
        </div>
      </div>
    );
  }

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

  const getClassIcon = (level: string) => {
    switch (level) {
      case 'Beginner':
        return '🌱';
      case 'Intermediate':
        return '🔥';
      case 'Intermediate-Advanced':
        return '⚡';
      case 'Advanced':
        return '✨';
      default:
        return '🧘';
    }
  };

  const instructorsTakingClass = instructors.filter((inst) => inst.classesSlugs?.includes(yogaClass.slug));

  const classSchedule = weeklySchedule.filter((item) => item.classSlug === yogaClass.slug);

  const relatedClasses = yogaClass.relatedSlugs
    .map((slug) => yogaClasses.find((c) => c.slug === slug))
    .filter(Boolean) as typeof yogaClasses;

  const whatToBring = ['Yoga mat', 'Comfortable clothes', 'Water bottle', 'Empty stomach (2-3 hours before class)'];

  return (
    <>
      <BookingDrawer isOpen={bookingOpen} onClose={() => setBookingOpen(false)} classSlug={yogaClass.slug} />

      {/* Breadcrumb */}
      <div className="bg-cream-dark pt-24 pb-4">
        <div className="container-studio">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Classes', href: '/classes' },
              { label: yogaClass.name },
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-5xl">{getClassIcon(yogaClass.level)}</span>
                <span className={`badge-${getLevelBadgeClass(yogaClass.level)}`}>{yogaClass.level}</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-display font-bold text-text-dark mb-4">{yogaClass.name}</h1>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 text-text-muted font-body">
                  <Clock size={20} className="text-saffron" />
                  <span>{yogaClass.duration} minutes</span>
                </div>
                <div className="flex items-center gap-2 text-text-muted font-body">
                  <Users size={20} className="text-saffron" />
                  <span>Group class</span>
                </div>
                <div className="flex items-center gap-2 text-text-muted font-body">
                  <DollarSign size={20} className="text-saffron" />
                  <span>₹{yogaClass.price}/drop-in</span>
                </div>
              </div>

              {yogaClass.fullDescription.split('\n').map((para, idx) => (
                <p key={idx} className="text-text-muted font-body text-lg mb-6 leading-relaxed">
                  {para}
                </p>
              ))}

              <button onClick={() => setBookingOpen(true)} className="btn-primary inline-flex items-center gap-2">
                Book This Class <ArrowRight size={18} />
              </button>
            </motion.div>

            {/* Right Column - Real Image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="hidden lg:block"
            >
              <div className="h-96 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={`https://images.unsplash.com/photo-${
                    yogaClass.slug === 'hatha-yoga' ? '1544367567-0f2fcb009e0b' :
                    yogaClass.slug === 'vinyasa-flow' ? '1593811167562-9cef47bfc4d7' :
                    yogaClass.slug === 'ashtanga-yoga' ? '1588286840104-8957b019727f' :
                    yogaClass.slug === 'yin-yoga' ? '1506126613408-eca07ce68773' :
                    yogaClass.slug === 'kundalini-yoga' ? '1599901860904-17e6ed7083a0' :
                    yogaClass.slug === 'power-yoga' ? '1549576490-b0b4831ef60a' :
                    yogaClass.slug === 'prenatal-yoga' ? '1518611012118-696072aa579a' :
                    yogaClass.slug === 'restorative-yoga' ? '1545389336-cf090694435e' :
                    yogaClass.slug === 'yoga-nidra' ? '1582213782179-e0d53f98f2ca' :
                    yogaClass.slug === 'aerial-yoga' ? '1524863479829-916d8e77f114' :
                    yogaClass.slug === 'kids-yoga' ? '1596496050827-8299e0220de1' :
                    '1571019614242-c5c5dee9f50b'
                  }?w=800&q=80&fit=crop`}
                  alt={yogaClass.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Origin Section */}
      <section className="section-padding bg-white">
        <div className="container-studio max-w-3xl">
          <h2 className="text-3xl font-display font-bold text-text-dark mb-4">The Origin & History</h2>
          <LotusDivider />
          <p className="text-text-muted font-body text-lg leading-relaxed">{yogaClass.origin}</p>
        </div>
      </section>

      {/* Session Structure */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio max-w-3xl">
          <h2 className="text-3xl font-display font-bold text-text-dark mb-4">Your Class Journey</h2>
          <p className="text-text-muted font-body text-lg mb-8">Here's what to expect during your {yogaClass.duration}-minute class:</p>

          <div className="space-y-6">
            {yogaClass.sessionStructure.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="card-studio p-6 border-l-4 border-saffron"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-saffron text-white font-bold font-display">
                      {idx + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-display font-bold text-text-dark mb-1">{item.name}</h3>
                    <p className="text-sm text-saffron font-ui font-semibold mb-2">{item.duration} minutes</p>
                    <p className="text-text-muted font-body text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-text-muted font-body text-sm mt-12 italic">Total duration: {yogaClass.sessionStructure.reduce((acc, item) => acc + item.duration, 0)} minutes</p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          <h2 className="text-3xl font-display font-bold text-text-dark mb-4 text-center">Benefits You'll Experience</h2>
          <LotusDivider className="justify-center" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {yogaClass.benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="card-studio p-6 text-center"
              >
                <div className="flex justify-center mb-4">
                  <Heart className="text-saffron" size={32} />
                </div>
                <p className="text-text-muted font-body">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Gain Section */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio max-w-3xl">
          <h2 className="text-3xl font-display font-bold text-text-dark mb-4">What You Gain from This Practice</h2>
          <LotusDivider />

          <div className="space-y-4">
            {yogaClass.whatYouGain.map((gain, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }} className="flex gap-4 items-start">
                <CheckCircle className="text-saffron flex-shrink-0 mt-1" size={24} />
                <p className="text-text-muted font-body text-lg">{gain}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For & Contraindications */}
      <section className="section-padding bg-white">
        <div className="container-studio grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <h2 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-2">
              <Users className="text-saffron" />
              Who Is This For?
            </h2>
            <LotusDivider />
            <p className="text-text-muted font-body text-lg leading-relaxed">{yogaClass.whoItsFor}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-2">
              <AlertCircle className="text-saffron" />
              Contraindications
            </h2>
            <LotusDivider />
            <div className="space-y-3">
              {yogaClass.contraindications.length > 0 ? (
                yogaClass.contraindications.map((contra, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <span className="text-saffron text-lg flex-shrink-0">⚠</span>
                    <p className="text-text-muted font-body">{contra}</p>
                  </div>
                ))
              ) : (
                <p className="text-text-muted font-body">No major contraindications. Please consult your doctor if you have specific health concerns.</p>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What to Bring */}
      <section className="section-padding bg-cream-dark">
        <div className="container-studio max-w-2xl">
          <h2 className="text-2xl font-display font-bold text-text-dark mb-4 flex items-center gap-2">
            <BookOpen className="text-saffron" />
            What to Bring
          </h2>
          <LotusDivider />

          <div className="space-y-3">
            {whatToBring.map((item, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }} className="flex gap-3 items-start card-studio p-4">
                <span className="text-saffron text-lg flex-shrink-0">✓</span>
                <p className="text-text-muted font-body">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      {classSchedule.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-studio">
            <h2 className="text-3xl font-display font-bold text-text-dark mb-4 text-center">Class Schedule</h2>
            <LotusDivider className="justify-center" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classSchedule.slice(0, 6).map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="card-studio p-6"
                >
                  <p className="text-saffron font-ui font-bold text-sm mb-2">{item.day}</p>
                  <p className="text-text-dark font-display font-bold text-xl mb-2">{item.time}</p>
                  <p className="text-text-muted text-sm font-body mb-2">With {item.instructor}</p>
                  <p className="text-text-muted text-xs font-body mb-4">{item.duration} minutes</p>

                  <div className="flex items-center justify-between pt-4 border-t border-border-default">
                    <span
                      className={`text-xs font-ui font-semibold px-2 py-1 rounded ${
                        item.availability === 'open' ? 'bg-green-100 text-green-700' : item.availability === 'filling' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {item.availability === 'open' ? '✓ Open' : item.availability === 'filling' ? '⚠ Filling' : '✕ Full'}
                    </span>
                    <button onClick={() => setBookingOpen(true)} className="text-saffron font-ui font-semibold text-sm hover:underline">
                      Book
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instructor Section */}
      {instructorsTakingClass.length > 0 && (
        <section className="section-padding bg-cream-dark">
          <div className="container-studio">
            <h2 className="text-3xl font-display font-bold text-text-dark mb-4 text-center">Your Instructors</h2>
            <LotusDivider className="justify-center" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {instructorsTakingClass.map((instructor) => (
                <motion.div key={instructor.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="card-studio overflow-hidden">
                  <div className="p-8 text-center">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full border-4 border-saffron bg-saffron-light flex items-center justify-center">
                      <span className="text-3xl font-display font-bold text-saffron">{instructor.imageInitials}</span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-text-dark mb-1">{instructor.name}</h3>
                    <p className="text-saffron text-sm font-ui font-semibold mb-4">{instructor.certification[0]}</p>

                    <div className="mb-6">
                      <p className="text-sm text-text-muted font-body mb-2">
                        <span className="font-semibold">{instructor.yearsTeaching}+ years</span> teaching
                      </p>
                      <p className="text-sm text-text-muted font-body mb-3 line-clamp-3">{instructor.philosophy}</p>
                    </div>

                    <Link to={`/instructors/${instructor.slug}`} className="text-saffron font-ui font-semibold hover:underline">
                      View Profile
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing Section */}
      <section className="section-padding bg-white">
        <div className="container-studio">
          <h2 className="text-3xl font-display font-bold text-text-dark mb-4 text-center">Pricing & Membership</h2>
          <LotusDivider className="justify-center" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="card-studio p-8 text-center">
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4">Drop-In</h3>
              <p className="text-4xl font-bold text-saffron mb-2">₹{yogaClass.price}</p>
              <p className="text-text-muted font-body text-sm mb-6">Per single class</p>
              <button onClick={() => setBookingOpen(true)} className="btn-primary w-full">
                Book Now
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card-studio p-8 text-center ring-2 ring-saffron transform lg:scale-105">
              <p className="text-saffron font-ui font-bold text-sm mb-3 uppercase">BEST VALUE</p>
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4">Monthly Pass</h3>
              <p className="text-4xl font-bold text-saffron mb-2">₹1,999</p>
              <p className="text-text-muted font-body text-sm mb-6">Unlimited classes for 30 days</p>
              <button onClick={() => setBookingOpen(true)} className="btn-primary w-full">
                Get Pass
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-studio p-8 text-center">
              <h3 className="text-2xl font-display font-bold text-text-dark mb-4">Quarterly Pass</h3>
              <p className="text-4xl font-bold text-saffron mb-2">₹4,999</p>
              <p className="text-text-muted font-body text-sm mb-6">Unlimited classes for 90 days</p>
              <button onClick={() => setBookingOpen(true)} className="btn-primary w-full">
                Get Pass
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Classes */}
      {relatedClasses.length > 0 && (
        <section className="section-padding bg-cream-dark">
          <div className="container-studio">
            <h2 className="text-3xl font-display font-bold text-text-dark mb-4 text-center">Related Classes You Might Enjoy</h2>
            <LotusDivider className="justify-center" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedClasses.slice(0, 3).map((relatedClass) => (
                <motion.div key={relatedClass.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="card-studio overflow-hidden hover:shadow-xl transition">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-4xl">{getClassIcon(relatedClass.level)}</span>
                      <span className={`badge-${getLevelBadgeClass(relatedClass.level)}`}>{relatedClass.level}</span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-text-dark mb-2">{relatedClass.name}</h3>

                    <div className="flex items-center gap-2 mb-4 text-sm text-text-muted font-body">
                      <Clock size={16} />
                      <span>{relatedClass.duration} min</span>
                    </div>

                    <p className="text-text-muted font-body text-sm mb-6">{relatedClass.shortDescription}</p>

                    <Link to={`/classes/${relatedClass.slug}`} className="flex items-center gap-2 text-saffron font-ui font-semibold hover:gap-3 transition-all">
                      Explore <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="section-padding bg-saffron">
        <div className="container-studio text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">Ready to Transform Your Practice?</h2>
          <p className="text-white/90 font-body text-lg mb-8 max-w-2xl mx-auto">Join our community of yoga practitioners and experience the profound benefits of {yogaClass.name}.</p>
          <button onClick={() => setBookingOpen(true)} className="inline-flex items-center gap-2 bg-white text-saffron font-ui font-bold px-8 py-3 rounded-lg hover:bg-cream transition">
            Book Your First Class <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </>
  );
}

export default ClassDetailPage;
