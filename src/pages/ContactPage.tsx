import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Mail, Clock, Check, AlertCircle } from 'lucide-react';
import { studioInfo } from '../data/studio';
import LotusDivider from '../components/LotusDivider';

interface FormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    subject: 'General',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: 'General',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const contactCards = [
    {
      icon: MapPin,
      title: 'Address',
      value: studioInfo.address,
      subtext: `${studioInfo.city}, ${studioInfo.state} ${studioInfo.zipCode}`
    },
    {
      icon: Phone,
      title: 'Phone 1',
      value: studioInfo.phones[0],
      href: `tel:${studioInfo.phones[0]}`
    },
    {
      icon: Phone,
      title: 'Phone 2',
      value: studioInfo.phones[1],
      href: `tel:${studioInfo.phones[1]}`
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: 'Chat with us',
      href: `https://wa.me/${studioInfo.whatsapp.replace(/[^\d]/g, '')}`
    },
    {
      icon: Mail,
      title: 'Email',
      value: studioInfo.email,
      href: `mailto:${studioInfo.email}`
    },
    {
      icon: Clock,
      title: 'Studio Hours',
      value: studioInfo.hours.weekday,
      subtext: 'Weekday hours'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1545389336-cf090694435e?w=1400&q=80&fit=crop"
            alt="Contact Praana Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-text-dark/60 via-text-dark/30 to-white" />
        </div>
        <div className="relative max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-white mb-6">Get in Touch</h1>
            <p className="text-xl text-white/85 max-w-2xl mx-auto">
              Have questions? Want to schedule a class? Need more information about our programs? We're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Map - Embeds Google Maps for Indore */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="w-full h-96 rounded-xl border-2 border-border-default overflow-hidden shadow-md">
            <iframe
              title="Praana Yoga Studio Location"
              src="https://maps.google.com/maps?q=Vijay+Nagar+Main+Road,+Indore,+Madhya+Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Contact Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              const content = (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  className={`p-6 rounded-lg border border-border-default text-center ${card.href ? 'hover:shadow-lg transition-all cursor-pointer' : ''}`}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-saffron/10 text-saffron mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-ui text-text-dark font-semibold mb-2">{card.title}</h3>
                  <p className="text-text-dark font-body font-semibold">{card.value}</p>
                  {card.subtext && <p className="text-sm text-text-muted font-body mt-1">{card.subtext}</p>}
                </motion.div>
              );

              return card.href ? (
                <a key={idx} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                content
              );
            })}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Contact Form & Hours */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-display text-text-dark mb-8">Send us a Message</h2>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center"
              >
                <Check size={48} className="text-green-600 mx-auto mb-4" />
                <h3 className="font-display text-xl text-green-700 mb-2">Thank you!</h3>
                <p className="text-green-600 font-body">We've received your message and will get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-ui text-text-dark mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border-default rounded-lg font-body focus:outline-none focus:ring-2 focus:ring-saffron"
                    placeholder="Your name"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-ui text-text-dark mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border-default rounded-lg font-body focus:outline-none focus:ring-2 focus:ring-saffron"
                    placeholder="+91 XXXX XXXX XX"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-ui text-text-dark mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border-default rounded-lg font-body focus:outline-none focus:ring-2 focus:ring-saffron"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-ui text-text-dark mb-2">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border-default rounded-lg font-body focus:outline-none focus:ring-2 focus:ring-saffron"
                  >
                    <option value="General">General Inquiry</option>
                    <option value="TTC">Teacher Training Inquiry</option>
                    <option value="Retreat">Retreat Information</option>
                    <option value="Corporate">Corporate Wellness</option>
                    <option value="Therapeutic">Therapeutic Yoga</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-ui text-text-dark mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-border-default rounded-lg font-body focus:outline-none focus:ring-2 focus:ring-saffron resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 px-6 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Studio Hours & Getting Here */}
          <div className="space-y-6">
            {/* Studio Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-border-default rounded-lg p-6"
            >
              <h3 className="font-display text-lg text-text-dark mb-4">Studio Hours</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-ui text-text-dark font-semibold">Weekday</p>
                  <p className="text-text-muted font-body">{studioInfo.hours.weekday}</p>
                </div>
                <div>
                  <p className="text-sm font-ui text-text-dark font-semibold">Saturday</p>
                  <p className="text-text-muted font-body">{studioInfo.hours.saturday}</p>
                </div>
                <div>
                  <p className="text-sm font-ui text-text-dark font-semibold">Sunday</p>
                  <p className="text-text-muted font-body">{studioInfo.hours.sunday}</p>
                </div>
              </div>
            </motion.div>

            {/* Getting Here */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-border-default rounded-lg p-6"
            >
              <h3 className="font-display text-lg text-text-dark mb-4">Getting Here</h3>
              <div className="space-y-3 text-sm font-body">
                <div>
                  <p className="font-ui font-semibold text-text-dark mb-1">Landmark</p>
                  <p className="text-text-muted">Opposite Vijay Nagar Police Station</p>
                </div>
                <div>
                  <p className="font-ui font-semibold text-text-dark mb-1">Parking</p>
                  <p className="text-text-muted">Ample street parking available</p>
                </div>
                <div>
                  <p className="font-ui font-semibold text-text-dark mb-1">Auto/Cab</p>
                  <p className="text-text-muted">5 minutes from main station</p>
                </div>
                <div>
                  <p className="font-ui font-semibold text-text-dark mb-1">Bus</p>
                  <p className="text-text-muted">Bus stop 100m away, Route 1 & 5</p>
                </div>
              </div>
            </motion.div>

            {/* New Branch */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border-2 border-saffron rounded-lg p-6 bg-saffron-light/10"
            >
              <div className="flex gap-3 mb-3">
                <AlertCircle size={20} className="text-saffron flex-shrink-0 mt-0.5" />
                <h3 className="font-display text-lg text-text-dark">Exciting News!</h3>
              </div>
              <p className="text-text-muted font-body text-sm mb-2">
                We're opening a new branch at <span className="font-semibold text-text-dark">Palasia Square</span> in December 2025.
              </p>
              <p className="text-sm text-saffron font-ui">Stay tuned for more details.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-saffron-light/20 text-center">
        <h2 className="text-2xl font-display text-text-dark mb-4">Can't wait to start?</h2>
        <p className="text-text-muted mb-6 max-w-2xl mx-auto">
          Join us for a free trial class or explore our full schedule.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="py-3 px-8 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all">
            Book Free Trial
          </button>
          <a
            href={`https://wa.me/${studioInfo.whatsapp.replace(/[^\d]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-8 border-2 border-saffron text-saffron rounded-lg font-ui hover:bg-saffron/5 transition-all"
          >
            Message on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
