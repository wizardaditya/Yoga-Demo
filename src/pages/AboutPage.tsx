import { motion } from 'framer-motion';
import { MapPin, Award, Heart, BookOpen, Handshake } from 'lucide-react';
import { studioInfo } from '../data/studio';
import LotusDivider from '../components/LotusDivider';

export default function AboutPage() {
  const stats = [
    { label: studioInfo.stats.students, title: 'Students Trained' },
    { label: studioInfo.stats.graduates, title: 'TTC Graduates' },
    { label: studioInfo.stats.years, title: 'Years in Service' },
    { label: studioInfo.stats.styles, title: 'Yoga Styles' },
    { label: studioInfo.stats.instructors, title: 'Expert Instructors' }
  ];

  const values = [
    {
      title: 'Parampara (Tradition)',
      desc: 'We honor the ancient wisdom of yoga passed down through generations. Our teachings are rooted in authentic lineages and classical texts, while being accessible to modern practitioners.'
    },
    {
      title: 'Sadhana (Practice)',
      desc: 'Consistent, dedicated practice is the heart of transformation. We support students in building sustainable practices tailored to their unique needs, abilities, and life circumstances.'
    },
    {
      title: 'Seva (Service)',
      desc: 'Yoga is not just personal transformation—it\'s about serving others and the community. We offer therapeutic yoga, accessible classes for seniors, and programs for underserved populations.'
    }
  ];

  const accreditations = [
    { icon: Award, title: 'Yoga Alliance', subtitle: 'International E-RYT 200 & 500' },
    { icon: Heart, title: 'IAYT Certified', subtitle: 'Certified Yoga Therapists' },
    { icon: BookOpen, title: 'Kaivalyadhama', subtitle: 'Institute-Trained Teachers' },
    { icon: Handshake, title: 'Community Partner', subtitle: 'NGO Partnerships for Social Impact' }
  ];

  const communityPrograms = [
    { title: 'Yoga for Seniors', desc: 'Specialized gentle classes for healthy aging and mobility' },
    { title: 'Corporate Wellness', desc: 'On-site programs for employee health and stress reduction' },
    { title: 'Therapeutic Yoga', desc: 'Personalized sessions for specific health conditions' },
    { title: 'Free Community Classes', desc: 'Monthly free classes open to all in the local community' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1588286840104-8957b019727f?w=1400&q=80&fit=crop"
            alt="About Praana"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-text-dark/60 via-text-dark/30 to-white" />
        </div>
        <div className="relative max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl sm:text-6xl font-display text-white font-bold mb-6">Our Story</h1>
            <p className="text-xl text-white/85 max-w-2xl mx-auto">
              Praana Yoga Studio is more than a place to practice. It's a sanctuary of transformation, rooted in ancient wisdom and dedicated to serving our community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-lg text-text-muted font-body leading-relaxed"
          >
            Praana Yoga Studio was founded in 2009 by Dr. Ramesh Joshi, who experienced the profound healing power of yoga after a devastating spinal injury left him bedridden. What began as a personal journey of recovery transformed into a lifelong mission to share yoga's transformative potential with others.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-text-muted font-body leading-relaxed"
          >
            Starting with just five students in a modest studio space, Praana has grown to serve over 3,200 practitioners across multiple locations in Indore. Our growth has never been about commercialization—it's been about deepening our commitment to authentic yoga education, therapeutic healing, and community service.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-text-muted font-body leading-relaxed"
          >
            Today, Praana is known throughout Central India for the caliber of our teachers, the authenticity of our teachings, and our unwavering commitment to making yoga accessible to all—regardless of age, ability, or background. We've trained over 680 yoga teachers who now share their practice in studios, schools, hospitals, and corporate environments across India and beyond.
          </motion.p>
        </div>
      </section>

      <LotusDivider />

      {/* The Founder */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">The Founder</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center"
            >
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-saffron shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80&fit=crop&crop=face"
                  alt="Dr. Ramesh Joshi"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-display text-2xl text-text-dark mb-3">Dr. Ramesh Joshi</h3>
                <p className="text-sm text-text-muted font-ui uppercase tracking-wide">
                  Founder & Lead Teacher, E-RYT 500, C-IAYT
                </p>
              </div>

              <p className="text-text-muted font-body leading-relaxed">
                Dr. Ramesh's journey with yoga began out of necessity when a severe spinal injury threatened to end his active life. Through consistent practice, he not only recovered but discovered yoga's profound capacity for healing and transformation. This personal experience became the foundation of his teaching philosophy.
              </p>

              <p className="text-text-muted font-body leading-relaxed">
                After completing rigorous training at India's most prestigious yoga institute—Kaivalyadhama in Lonavala—Dr. Ramesh earned his E-RYT 500 certification and specialized training in Yoga Therapy (C-IAYT). For over two decades, he has been teaching, training, and mentoring yoga practitioners and teachers.
              </p>

              <p className="text-text-muted font-body leading-relaxed">
                Beyond the studio, Dr. Ramesh has worked with hospitals to integrate yoga into therapeutic protocols, trained corporate employees in stress management, and advocated for yoga's recognition in India's healthcare system. He believes that yoga's ancient wisdom, properly understood and authentically taught, has the power to heal individual bodies, families, communities, and ultimately, our world.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* By the Numbers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">By the Numbers</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center p-6 bg-cream/30 rounded-lg border border-border-default"
              >
                <p className="text-4xl font-display text-saffron mb-2">{stat.label}</p>
                <p className="text-text-muted font-body">{stat.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Studio Tour - Real Images */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Studio Tour</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: 'Main Yoga Hall', img: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=75&fit=crop' },
              { label: 'Meditation Room', img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=75&fit=crop' },
              { label: 'Private Session Studio', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=75&fit=crop' },
              { label: 'Therapy Room', img: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=75&fit=crop' },
              { label: 'Community Space', img: 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=600&q=75&fit=crop' },
              { label: 'Reception & Café', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=75&fit=crop' },
            ].map((room, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="overflow-hidden rounded-xl border border-border-default group"
              >
                <div className="relative w-full h-56 overflow-hidden">
                  <img
                    src={room.img}
                    alt={room.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-text-dark/70 to-transparent p-4">
                    <p className="font-ui text-white font-semibold">{room.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Our Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 rounded-lg border border-border-default"
              >
                <h3 className="font-display text-xl text-saffron mb-3">{value.title}</h3>
                <p className="text-text-muted font-body">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Accreditations */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Accreditations & Partnerships</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {accreditations.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="text-center p-6 bg-white rounded-lg border border-border-default"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-saffron/10 text-saffron mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-ui text-text-dark font-semibold mb-1">{item.title}</h3>
                  <p className="text-xs text-text-muted">{item.subtitle}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Community Programs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Community Programs</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {communityPrograms.map((program, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 bg-gradient-to-br from-saffron-light/20 to-sage-light/20 rounded-lg border border-border-default"
              >
                <h3 className="font-display text-xl text-text-dark mb-3">{program.title}</h3>
                <p className="text-text-muted font-body">{program.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-saffron-light/20 text-center">
        <h2 className="text-2xl font-display text-text-dark mb-4">Join Our Community</h2>
        <p className="text-text-muted mb-6 max-w-2xl mx-auto">
          Experience the difference of authentic yoga education in a welcoming, supportive environment.
        </p>
        <button className="inline-block py-3 px-8 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all">
          Book a Free Trial Class
        </button>
      </section>
    </div>
  );
}
