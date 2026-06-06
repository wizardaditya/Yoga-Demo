import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Wifi, Monitor, Clock, Users, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { weeklySchedule } from '../data/schedule';
import LotusDivider from '../components/LotusDivider';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'What if I miss a live class?',
    answer: 'All classes are recorded and available in your member portal for 7 days (unlimited members) or 30 days (quarterly/annual members). You can practice at your own pace anytime.'
  },
  {
    question: 'Can the instructor see me on camera?',
    answer: 'No, your camera is completely optional. You can participate with or without video. The instructor can see the participant count but not individual video feeds unless you choose to enable yours.'
  },
  {
    question: 'What if I\'m in a different time zone?',
    answer: 'All recordings are available 24/7, so you can practice whenever it suits your schedule. We also schedule some weekend classes to accommodate international students.'
  },
  {
    question: 'Can I switch from online to in-studio classes?',
    answer: 'Absolutely! You can alternate between online and in-studio classes as you prefer. Your membership covers both formats seamlessly. Just select the format when you book.'
  }
];

const testimonials = [
  {
    name: 'Priya S.',
    city: 'Mumbai',
    text: 'As a working mother, online classes at Praana have been a lifesaver. I can practice from home with my baby napping upstairs. The instructors are so present and helpful.'
  },
  {
    name: 'Rajesh M.',
    city: 'Bangalore',
    text: 'I travel constantly for work. Having access to live and recorded classes means I never miss my practice. The recordings are crystal clear and the energy is still palpable.'
  },
  {
    name: 'Ananya K.',
    city: 'Delhi',
    text: 'I took my first yoga class online with Praana during COVID and fell in love. Now I do a mix of online and in-person. Truly world-class instruction from my living room.'
  }
];

export default function OnlineClassesPage() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(0);

  const onlineClasses = weeklySchedule.filter((item) => item.isOnline);
  const groupedByDay = onlineClasses.reduce(
    (acc, item) => {
      if (!acc[item.day]) acc[item.day] = [];
      acc[item.day].push(item);
      return acc;
    },
    {} as Record<string, typeof onlineClasses>
  );

  const daysOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const orderedDays = daysOrder.filter((day) => groupedByDay[day]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sage-light/30 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl sm:text-6xl font-display text-saffron-dark mb-6">
              Practice from anywhere
            </h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Live online yoga classes with expert instructors. Join our growing global community of students practicing from home, the office, or while traveling.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Monitor,
                title: 'Sign Up & Log In',
                desc: 'Choose your membership and log into our online portal. No special equipment needed—just a laptop, tablet, or phone.'
              },
              {
                icon: Clock,
                title: 'Join Live or Watch Later',
                desc: 'Attend live classes with real-time guidance from instructors, or access the full recording library at your convenience.'
              },
              {
                icon: Users,
                title: 'Practice & Connect',
                desc: 'Practice at your own pace with direct support from instructors. Mute your camera anytime. Build community with fellow practitioners worldwide.'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-saffron/10 text-saffron mb-4">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-display text-xl text-text-dark mb-3">{item.title}</h3>
                  <p className="text-text-muted font-body">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* What's Included */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">What's Included</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'Unlimited live online classes',
              'Access to class recordings (7-30 days based on membership)',
              'Expert instruction from certified yoga teachers',
              'Flexible scheduling - practice anytime',
              'HD video and crystal-clear audio',
              'Interactive Q&A with instructors',
              'Online community access',
              'Progress tracking in your member portal'
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex gap-3 items-start"
              >
                <Check size={20} className="text-saffron flex-shrink-0 mt-1" />
                <span className="text-text-dark font-body">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Online Schedule */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Online Class Schedule</h2>

          {orderedDays.length === 0 ? (
            <p className="text-center text-text-muted">No online classes scheduled at the moment.</p>
          ) : (
            <div className="space-y-6">
              {orderedDays.map((day) => (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="border border-border-default rounded-lg overflow-hidden"
                >
                  <div className="bg-saffron/5 px-6 py-4 border-b border-border-default">
                    <h3 className="font-display text-xl text-text-dark">{day}</h3>
                  </div>
                  <div className="divide-y divide-border-default">
                    {groupedByDay[day].map((item, idx) => (
                      <div
                        key={idx}
                        className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-cream/30 transition-colors"
                      >
                        <div className="flex-1">
                          <p className="font-ui text-lg text-text-dark font-semibold">{item.className}</p>
                          <p className="text-sm text-text-muted">{item.instructor}</p>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-text-muted">
                          <div className="flex items-center gap-1">
                            <Clock size={16} />
                            {item.time}
                          </div>
                          <div className="flex items-center gap-1">
                            <Wifi size={16} />
                            {item.duration} min
                          </div>
                        </div>
                        <button className="px-4 py-2 border border-saffron text-saffron rounded-lg text-sm font-ui hover:bg-saffron/5 transition-colors">
                          Join Class
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <LotusDivider />

      {/* Pricing */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream/20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Online Pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { period: 'Monthly', price: '₹999', duration: '1 month', best: false },
              { period: 'Quarterly', price: '₹2,499', duration: '3 months', best: true },
              { period: 'International', price: '$29/mo', duration: 'Monthly', best: false }
            ].map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`p-6 rounded-lg text-center ${
                  plan.best
                    ? 'ring-2 ring-saffron bg-white'
                    : 'border border-border-default bg-white'
                }`}
              >
                {plan.best && (
                  <div className="inline-block px-3 py-1 bg-saffron text-white rounded-full text-xs font-ui mb-4">
                    Best Value
                  </div>
                )}
                <h3 className="font-display text-2xl text-text-dark mb-2">{plan.period}</h3>
                <p className="text-sm text-text-muted mb-4">{plan.duration}</p>
                <p className="text-4xl font-display text-saffron mb-6">{plan.price}</p>
                <button className={`w-full py-2 px-4 rounded-lg font-ui transition-all ${
                  plan.best
                    ? 'bg-saffron text-white hover:bg-saffron-dark'
                    : 'border border-saffron text-saffron hover:bg-saffron/5'
                }`}>
                  Subscribe
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Tech Requirements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Tech Requirements</h2>
          <div className="space-y-4">
            {[
              { item: 'Internet Connection', requirement: 'Stable broadband or WiFi (5+ Mbps recommended)' },
              { item: 'Device', requirement: 'Laptop, tablet, or smartphone with a recent browser' },
              { item: 'Space', requirement: 'A quiet space with enough room to stretch (yoga mat size)' },
              { item: 'Audio/Video', requirement: 'Microphone and speakers/headphones (camera optional)' }
            ].map((req, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex gap-4 p-4 bg-cream/30 rounded-lg border border-border-default"
              >
                <Check size={20} className="text-saffron flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-ui text-text-dark font-semibold">{req.item}</p>
                  <p className="text-sm text-text-muted">{req.requirement}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Testimonials */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-saffron-light/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">What Our Online Students Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-lg border border-border-default"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-saffron text-saffron" />
                  ))}
                </div>
                <p className="text-text-dark font-body mb-4">{testimonial.text}</p>
                <p className="font-ui font-semibold text-text-dark">{testimonial.name}</p>
                <p className="text-sm text-text-muted">{testimonial.city}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Online Classes FAQs</h2>

          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="border border-border-default rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-cream/30 transition-colors"
                >
                  <h3 className="font-ui text-left text-text-dark font-semibold">{item.question}</h3>
                  {expandedFAQ === idx ? (
                    <ChevronUp className="text-saffron" />
                  ) : (
                    <ChevronDown className="text-text-muted" />
                  )}
                </button>

                {expandedFAQ === idx && (
                  <div className="px-6 py-4 bg-cream/10 border-t border-border-default">
                    <p className="text-text-muted font-body">{item.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-saffron-light/20 text-center">
        <h2 className="text-2xl font-display text-text-dark mb-4">Ready to practice online?</h2>
        <p className="text-text-muted mb-6 max-w-2xl mx-auto">
          Try your first class free. No credit card required.
        </p>
        <button className="inline-block py-3 px-8 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all">
          Start Your Free Trial
        </button>
      </section>
    </div>
  );
}
