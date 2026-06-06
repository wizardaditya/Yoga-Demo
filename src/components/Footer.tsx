import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { studioInfo } from '../data/studio';

const LotusSVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="4" fill="currentColor" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const angle = (i * Math.PI * 2) / 8;
      const x2 = 16 + Math.cos(angle) * 12;
      const y2 = 16 + Math.sin(angle) * 12;
      return (
        <ellipse
          key={i}
          cx={x2}
          cy={y2}
          rx="3"
          ry="5"
          fill="currentColor"
          transform={`rotate(${(i * 360) / 8} 16 16)`}
          opacity="0.8"
        />
      );
    })}
  </svg>
);

export default function Footer() {
  const classes = [
    { name: 'Hatha Yoga', slug: 'hatha-yoga' },
    { name: 'Vinyasa Flow', slug: 'vinyasa-flow' },
    { name: 'Ashtanga Yoga', slug: 'ashtanga-yoga' },
    { name: 'Yin Yoga', slug: 'yin-yoga' },
    { name: 'Kundalini Yoga', slug: 'kundalini-yoga' },
    { name: 'Power Yoga', slug: 'power-yoga' },
    { name: 'Prenatal Yoga', slug: 'prenatal-yoga' },
    { name: 'Restorative Yoga', slug: 'restorative-yoga' },
    { name: 'Yoga Nidra', slug: 'yoga-nidra' },
    { name: 'Aerial Yoga', slug: 'aerial-yoga' },
    { name: 'Kids Yoga', slug: 'kids-yoga' },
    { name: 'Therapeutic Yoga', slug: 'therapeutic-yoga' },
  ];

  const programs = [
    { name: 'Teacher Training (TTC)', path: '/teacher-training' },
    { name: 'Online Classes', path: '/online-classes' },
    { name: 'Retreats & Workshops', path: '/retreats' },
    { name: 'Memberships', path: '/memberships' },
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-text-dark text-cream">
      <div className="container-studio mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Logo & Social */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="text-saffron">
                <LotusSVG />
              </div>
              <span className="font-display text-xl font-bold">Praana</span>
            </div>
            <p className="font-body text-sm text-cream/80 mb-2">
              {studioInfo.tagline}
            </p>
            <p className="font-body text-sm text-cream/70 mb-6">
              Serving Indore since {studioInfo.founded}
            </p>
            <div className="flex gap-4">
              <a
                href={studioInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-saffron hover:text-saffron-light transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={studioInfo.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-saffron hover:text-saffron-light transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a
                href={studioInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-saffron hover:text-saffron-light transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={`https://wa.me/${studioInfo.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-saffron hover:text-saffron-light transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Classes */}
          <div>
            <h3 className="font-display text-lg font-bold mb-6">Classes</h3>
            <ul className="space-y-3">
              {classes.map((cls) => (
                <li key={cls.slug}>
                  <Link
                    to={`/classes/${cls.slug}`}
                    className="font-body text-sm text-cream/80 hover:text-saffron transition-colors"
                  >
                    {cls.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h3 className="font-display text-lg font-bold mb-6">Programs</h3>
            <ul className="space-y-3">
              {programs.map((prog) => (
                <li key={prog.path}>
                  <Link
                    to={prog.path}
                    className="font-body text-sm text-cream/80 hover:text-saffron transition-colors"
                  >
                    {prog.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-display text-lg font-bold mb-6">Visit Us</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={18} className="text-saffron flex-shrink-0 mt-1" />
                <div className="font-body text-sm text-cream/80">
                  <p>{studioInfo.address}</p>
                  <p>{studioInfo.city}, {studioInfo.state}</p>
                  <p>{studioInfo.zipCode}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone size={18} className="text-saffron flex-shrink-0 mt-0.5" />
                <div className="font-body text-sm text-cream/80">
                  {studioInfo.phones.map((p) => (
                    <p key={p}>
                      <a href={`tel:${p}`} className="hover:text-saffron transition-colors">{p}</a>
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Mail size={18} className="text-saffron flex-shrink-0 mt-0.5" />
                <div className="font-body text-sm text-cream/80">
                  <a href={`mailto:${studioInfo.email}`} className="hover:text-saffron transition-colors">
                    {studioInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock size={18} className="text-saffron flex-shrink-0 mt-0.5" />
                <div className="font-body text-sm text-cream/80">
                  <p>Mon–Sat: {studioInfo.hours.weekday}</p>
                  <p>Sunday: {studioInfo.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-cream/70">
            &copy; {new Date().getFullYear()} {studioInfo.name}. All rights reserved.
          </p>
          <div className="flex gap-6 flex-wrap justify-center">
            <Link to="/about" className="font-body text-sm text-cream/70 hover:text-saffron transition-colors">
              Privacy Policy
            </Link>
            <span className="text-cream/40">|</span>
            <Link to="/about" className="font-body text-sm text-cream/70 hover:text-saffron transition-colors">
              Refund Policy
            </Link>
            <span className="text-cream/40">|</span>
            <Link to="/about" className="font-body text-sm text-cream/70 hover:text-saffron transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
