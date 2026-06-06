import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Send } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import LotusDivider from '../components/LotusDivider';

interface CourseCard {
  title: string;
  hours: number;
  regular: number;
  early: number;
  description: string;
}

interface SpecialtyCourse {
  name: string;
  hours: number;
  regular: number;
  early: number;
}

const mainCourses: CourseCard[] = [
  {
    title: '200-Hour Yoga Teacher Training',
    hours: 200,
    regular: 55000,
    early: 35000,
    description:
      'Complete foundation program including asana, pranayama, meditation, philosophy, anatomy, teaching methodology, and business essentials. Our most popular certification path.',
  },
  {
    title: '300-Hour Advanced Teacher Training',
    hours: 300,
    regular: 70000,
    early: 45000,
    description:
      'Build upon your 200-hour foundation with advanced techniques, deeper philosophy, specialized teaching skills, and internship opportunities to become an exceptional teacher.',
  },
];

const specialtyCourses: SpecialtyCourse[] = [
  { name: 'Prenatal Yoga', hours: 50, regular: 18000, early: 12000 },
  { name: 'Kids Yoga', hours: 50, regular: 15000, early: 10000 },
  { name: 'Yin Yoga', hours: 30, regular: 12000, early: 8000 },
  { name: 'Yoga Nidra', hours: 20, regular: 8000, early: 5000 },
  { name: 'Corporate Yoga', hours: 20, regular: 10000, early: 6500 },
];

const curriculumSections = [
  {
    title: 'Asana (Postures)',
    description:
      'Master 84+ classical yoga poses with correct alignment, modifications for different bodies, and teaching progressions. Learn how poses affect the nervous system and physiology.',
  },
  {
    title: 'Pranayama (Breathing)',
    description:
      'Explore the science of breath with techniques like Ujjayi, Nadi Shodhana, Kapalabhati, and Bhastrika. Understand how pranayama affects prana (life force) and consciousness.',
  },
  {
    title: 'Meditation & Mindfulness',
    description:
      'Develop a consistent personal meditation practice. Learn to guide students into deep states of meditation, mindfulness, and yoga nidra.',
  },
  {
    title: 'Yoga Philosophy',
    description:
      'Study the Yoga Sutras, Bhagavad Gita, Upanishads, and other foundational texts. Understand the 8 Limbs of Yoga and how yoga wisdom applies to modern life.',
  },
  {
    title: 'Human Anatomy & Physiology',
    description:
      'Learn skeletal, muscular, and nervous system anatomy relevant to yoga. Understand biomechanics, injury prevention, and how yoga affects all body systems.',
  },
  {
    title: 'Teaching Methodology',
    description:
      'Master the art of teaching yoga—sequencing classes, giving verbal cues, making adjustments, managing group dynamics, and developing your unique teaching voice.',
  },
  {
    title: 'Business & Marketing',
    description:
      'Launch your yoga career with confidence. Learn studio management, client retention, social media marketing, pricing, and building your yoga brand.',
  },
  {
    title: 'Ayurveda (Traditional Medicine)',
    description:
      'Explore the sister science of yoga. Learn doshas, constitution types, and how to recommend yoga practices based on individual constitutional needs.',
  },
  {
    title: 'Mantra & Sound',
    description:
      'Study sacred Sanskrit mantras, their meanings, and vibrational power. Learn traditional chants and how to incorporate sound into your teaching.',
  },
];

const testimonials = [
  {
    name: 'Priya Malhotra',
    role: 'E-RYT 500, Studio Owner',
    text: 'The TTC at Praana completely transformed my understanding of yoga. It wasn\'t just about learning poses—it was about discovering myself. I went from being an accountant to owning a successful yoga studio. This program changed my life.',
    image: 'PM',
  },
  {
    name: 'Arun Singh',
    role: 'Yoga Therapist, Online Teacher',
    text: 'The comprehensive curriculum, experienced teachers, and supportive community made this the best decision I could have made. Three years later, I\'m helping thousands of students online and offline. Grateful beyond words.',
    image: 'AS',
  },
  {
    name: 'Divya Kapoor',
    role: 'Prenatal Yoga Specialist',
    text: 'I completed the 200-hour program and then continued with the Prenatal specialization. The depth of knowledge and personalized attention from the teachers was extraordinary. Now I\'m supporting hundreds of pregnant women through yoga.',
    image: 'DK',
  },
];

const faqs = [
  {
    question: 'What is the difference between 200-hour and 300-hour training?',
    answer:
      '200-hour training is a foundational certification recognized internationally (RYT 200) that covers all essential yoga knowledge. 300-hour training (requiring 200-hour prerequisite) is advanced, allowing you to become E-RYT 500 and develop specialization and mastery in specific areas of yoga.',
  },
  {
    question: 'Do I need prior yoga experience to enroll?',
    answer:
      'We welcome students of all levels! While some personal yoga practice background is helpful, it\'s not required. Our program accommodates complete beginners while also satisfying experienced practitioners seeking formal certification.',
  },
  {
    question: 'What is the time commitment?',
    answer:
      'Our 200-hour program typically runs for 4-5 months with classes 4-5 days per week. We offer flexible scheduling including intensive options. The 300-hour program extends 5-6 months. We work with your schedule to make training accessible.',
  },
  {
    question: 'Is Praana\'s certification internationally recognized?',
    answer:
      'Yes! Praana is registered with Yoga Alliance, and our graduates receive RYT 200 and E-RYT 500 certifications recognized worldwide. Our 200-hour program meets all Yoga Alliance requirements.',
  },
  {
    question: 'What career opportunities exist after completion?',
    answer:
      'Our graduates teach in studios, schools, corporations, hospitals, run private practices, open studios, teach online, specialize in therapeutic or prenatal yoga, and more. Career support and mentorship are provided throughout the program.',
  },
  {
    question: 'Can I do 200-hour and specialty courses together?',
    answer:
      'Absolutely! Many students combine the 200-hour with a specialty course (like Prenatal or Kids yoga) for a more comprehensive foundation. We customize training paths based on your goals.',
  },
  {
    question: 'What is the teaching style at Praana TTC?',
    answer:
      'Our teaching emphasizes authenticity, lineage knowledge, and practical application. Classes are a blend of traditional wisdom and modern understanding, with plenty of practice, feedback, and personal mentorship.',
  },
  {
    question: 'What happens after I complete the training?',
    answer:
      'You receive your RYT certification and join our alumni network of 680+ teachers. We offer ongoing mentorship, continued education workshops, job placement support, and a supportive community of teachers who help each other grow.',
  },
];

export default function TeacherTrainingPage() {
  const [expandedCurriculum, setExpandedCurriculum] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    currentLevel: '',
    course: '',
    format: '',
    questions: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone && formData.course) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          currentLevel: '',
          course: '',
          format: '',
          questions: '',
        });
        setFormSubmitted(false);
      }, 3000);
    }
  };

  return (
    <>
      <Breadcrumbs items={[{ label: 'Teacher Training' }]} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-text-dark leading-tight">
            Become a certified yoga teacher
          </h1>
          <p className="font-body text-lg text-text-muted max-w-2xl mx-auto">
            Join 680+ graduates from Praana's internationally recognized yoga teacher training programs.
            Transform your passion for yoga into a meaningful career.
          </p>
        </div>

        <LotusDivider />

        {/* Course Cards */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark text-center">Our Programs</h2>

          {/* Main Courses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mainCourses.map((course, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="card-studio space-y-4"
              >
                <div className="space-y-2">
                  <p className="font-body text-sm text-saffron font-semibold">CERTIFICATION PROGRAM</p>
                  <h3 className="font-display text-2xl font-bold text-text-dark">
                    {course.title}
                  </h3>
                  <p className="font-body text-sm text-gold">
                    {course.hours} Hours | Yoga Alliance Certified
                  </p>
                </div>

                <p className="font-body text-base text-text-muted leading-relaxed">
                  {course.description}
                </p>

                <div className="border-t border-border-default pt-4">
                  <p className="font-body text-sm text-text-muted mb-3">Pricing Options</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-body text-text-dark">Regular Price:</span>
                      <span className="font-display text-lg font-bold text-text-dark">
                        ₹{course.regular.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-body text-text-dark">Early Bird:</span>
                      <span className="font-display text-lg font-bold text-saffron">
                        ₹{course.early.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Specialty Courses */}
          <div className="space-y-4 mt-8">
            <h3 className="font-display text-2xl font-bold text-text-dark">Specialty Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {specialtyCourses.map((course, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                  className="card-studio space-y-3"
                >
                  <p className="font-display font-bold text-text-dark">{course.name}</p>
                  <p className="font-body text-sm text-gold">{course.hours} Hours</p>
                  <div className="space-y-1 border-t border-border-default pt-3">
                    <div className="flex justify-between">
                      <span className="font-body text-xs text-text-muted">Regular:</span>
                      <span className="font-body font-semibold text-text-dark">
                        ₹{course.regular.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-body text-xs text-text-muted">Early Bird:</span>
                      <span className="font-body font-semibold text-saffron">
                        ₹{course.early.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <LotusDivider />

        {/* Curriculum */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark">Curriculum</h2>

          <div className="space-y-2">
            {curriculumSections.map((section, idx) => (
              <motion.div
                key={idx}
                className="border border-border-default rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedCurriculum(expandedCurriculum === idx ? null : idx)
                  }
                  className="w-full flex items-center justify-between p-4 bg-cream-dark hover:bg-cream transition-colors"
                >
                  <h3 className="font-display font-bold text-text-dark text-left">{section.title}</h3>
                  {expandedCurriculum === idx ? (
                    <ChevronUp className="text-saffron flex-shrink-0" />
                  ) : (
                    <ChevronDown className="text-text-muted flex-shrink-0" />
                  )}
                </button>

                <AnimatePresence>
                  {expandedCurriculum === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="font-body text-base text-text-muted leading-relaxed p-4 bg-white border-t border-border-default">
                        {section.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <LotusDivider />

        {/* Testimonials */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark text-center">
            From Our Graduates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + idx * 0.1 }}
                className="card-studio space-y-4"
              >
                {/* Avatar */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-saffron to-saffron-dark rounded-full flex items-center justify-center border-2 border-saffron">
                    <span className="font-display text-xl font-bold text-cream">
                      {testimonial.image}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <p className="font-body text-base text-text-muted leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t border-border-default pt-3">
                    <p className="font-display font-bold text-text-dark">{testimonial.name}</p>
                    <p className="font-body text-sm text-saffron">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <LotusDivider />

        {/* Alumni Stats */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark text-center">
            Our Global Community
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-studio space-y-6 text-center"
          >
            <div>
              <p className="font-body text-text-muted mb-3">Our 680+ graduates teach yoga in:</p>
              <p className="font-body text-lg text-text-dark leading-relaxed">
                India, USA, UK, Canada, Australia, Singapore, Dubai, Thailand, Indonesia,
                Malaysia, and more. They teach in studios, schools, corporations, hospitals,
                and online platforms, touching the lives of thousands of yoga students worldwide.
              </p>
            </div>
          </motion.div>
        </motion.section>

        <LotusDivider />

        {/* FAQ */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark">Frequently Asked Questions</h2>

          <div className="space-y-2">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                className="border border-border-default rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 bg-cream-dark hover:bg-cream transition-colors"
                >
                  <h3 className="font-body font-semibold text-text-dark text-left">{faq.question}</h3>
                  {expandedFaq === idx ? (
                    <ChevronUp className="text-saffron flex-shrink-0" />
                  ) : (
                    <ChevronDown className="text-text-muted flex-shrink-0" />
                  )}
                </button>

                <AnimatePresence>
                  {expandedFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="font-body text-base text-text-muted leading-relaxed p-4 bg-white border-t border-border-default">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <LotusDivider />

        {/* Application Form */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="space-y-6 max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl font-bold text-text-dark text-center">
            Apply for Teacher Training
          </h2>

          <div className="card-studio">
            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 gap-4"
              >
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
                <p className="font-display text-xl font-bold text-text-dark text-center">
                  Application Received!
                </p>
                <p className="font-body text-text-muted text-center">
                  We'll contact you within 24 hours to discuss your training options.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block font-body font-semibold text-text-dark mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block font-body font-semibold text-text-dark mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block font-body font-semibold text-text-dark mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                  />
                </div>

                {/* Current Level */}
                <div>
                  <label className="block font-body font-semibold text-text-dark mb-2">
                    Current Yoga Level
                  </label>
                  <select
                    name="currentLevel"
                    value={formData.currentLevel}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                  >
                    <option value="">Select your level</option>
                    <option value="beginner">Beginner (less than 1 year)</option>
                    <option value="intermediate">Intermediate (1-3 years)</option>
                    <option value="advanced">Advanced (3+ years)</option>
                  </select>
                </div>

                {/* Course Selection */}
                <div>
                  <label className="block font-body font-semibold text-text-dark mb-2">
                    Preferred Course *
                  </label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                  >
                    <option value="">Select a course</option>
                    <option value="200-hour">200-Hour Teacher Training</option>
                    <option value="300-hour">300-Hour Advanced Training</option>
                    {specialtyCourses.map((course) => (
                      <option key={course.name} value={`specialty-${course.name}`}>
                        {course.name} Specialization
                      </option>
                    ))}
                  </select>
                </div>

                {/* Format */}
                <div>
                  <label className="block font-body font-semibold text-text-dark mb-2">
                    Preferred Format
                  </label>
                  <select
                    name="format"
                    value={formData.format}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
                  >
                    <option value="">Select format</option>
                    <option value="intensive">Intensive (Full-time)</option>
                    <option value="part-time">Part-time (Weekends/Evenings)</option>
                    <option value="flexible">Flexible (Self-paced)</option>
                  </select>
                </div>

                {/* Questions */}
                <div>
                  <label className="block font-body font-semibold text-text-dark mb-2">
                    Questions or Comments
                  </label>
                  <textarea
                    name="questions"
                    value={formData.questions}
                    onChange={handleFormChange}
                    placeholder="Tell us about your yoga journey and why you want to teach..."
                    rows={4}
                    className="w-full px-4 py-3 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!formData.name || !formData.email || !formData.phone || !formData.course}
                  className="btn-primary w-full py-3 rounded-lg font-display font-bold text-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                  Submit Application
                </button>

                <p className="font-body text-xs text-text-muted text-center">
                  We'll review your application and contact you within 24 hours to discuss the program.
                </p>
              </form>
            )}
          </div>
        </motion.section>
      </motion.div>
    </>
  );
}
