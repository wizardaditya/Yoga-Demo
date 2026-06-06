import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Check } from 'lucide-react';
import { blogPosts } from '../data/blog';
import LotusDivider from '../components/LotusDivider';

const BLOG_IMAGES: Record<string, string> = {
  'hatha-vs-vinyasa': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=75&fit=crop',
  'pranayama-for-beginners': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=75&fit=crop',
  'yoga-for-pcod': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=75&fit=crop',
  'waking-up-for-yoga': 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=600&q=75&fit=crop',
  'rishikesh-ttc-diary': 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600&q=75&fit=crop',
  'ayurveda-and-yoga': 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=75&fit=crop',
  'aerial-yoga-safe': 'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=600&q=75&fit=crop',
  'yoga-nidra-sleep': 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&q=75&fit=crop',
  'home-yoga-practice': 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=75&fit=crop',
  'corporate-yoga-program': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=75&fit=crop',
};

function getBlogImage(slug: string) {
  return BLOG_IMAGES[slug] || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=75&fit=crop';
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));
  const categoryColors: Record<string, string> = {
    'Yoga Philosophy': 'bg-saffron/10 text-saffron',
    'Breathwork': 'bg-sage/10 text-sage',
    'Ayurveda': 'bg-gold/10 text-gold',
    'Meditation': 'bg-sage-light/20 text-sage-dark',
    'Asana Guides': 'bg-saffron-light/20 text-saffron-dark',
    'Health & Wellness': 'bg-rose-100/50 text-rose-700',
    'Retreats': 'bg-saffron-light/30 text-saffron-dark',
    'Teacher Stories': 'bg-amber-100/50 text-amber-700',
    'Lifestyle': 'bg-sky-100/50 text-sky-700',
    'Practice Tips': 'bg-green-100/50 text-green-700',
    'Corporate Wellness': 'bg-blue-100/50 text-blue-700',
    'Safety & Technique': 'bg-purple-100/50 text-purple-700',
    'Meditation & Rest': 'bg-indigo-100/50 text-indigo-700',
    'Holistic Health': 'bg-teal-100/50 text-teal-700'
  };

  const filteredPosts = selectedCategory
    ? blogPosts.filter((post) => post.category === selectedCategory)
    : blogPosts;

  const featuredPost = blogPosts[0];

  const popularPosts = blogPosts.slice(1, 4);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-saffron-light/30 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl sm:text-6xl font-display text-saffron-dark mb-6">Yoga Wisdom</h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Explore in-depth articles on yoga philosophy, practices, health science, and how to deepen your journey. Written by our experienced teachers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-8 items-center bg-cream/20 rounded-lg overflow-hidden"
          >
            {/* Featured Image */}
            <div className="relative h-80 overflow-hidden">
              <img
                src={getBlogImage(featuredPost.slug)}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-text-dark/30 to-transparent" />
            </div>

            {/* Featured Content */}
            <div className="p-8">
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-ui mb-4 ${categoryColors[featuredPost.category] || 'bg-gray-100 text-gray-700'}`}>
                {featuredPost.category}
              </div>
              <h2 className="font-display text-3xl text-text-dark mb-4">{featuredPost.title}</h2>
              <p className="text-text-muted font-body mb-6">{featuredPost.excerpt}</p>

              <div className="flex flex-wrap gap-4 text-sm text-text-muted mb-6 font-body">
                <span>{featuredPost.author}</span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {new Date(featuredPost.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span>{featuredPost.readTime} min read</span>
              </div>

              <Link
                to={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 text-saffron font-ui hover:gap-3 transition-all"
              >
                Read Article <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <LotusDivider />

      {/* Category Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 sticky top-20 bg-white border-b border-border-default z-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full font-body whitespace-nowrap transition-all ${
                selectedCategory === null
                  ? 'bg-saffron text-white'
                  : 'bg-cream text-text-dark hover:bg-cream-dark'
              }`}
            >
              All Articles
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-body whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-saffron text-white'
                    : 'bg-cream text-text-dark hover:bg-cream-dark'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid with Sidebar */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-text-muted">No articles found in this category.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredPosts.map((post, idx) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.05 }}
                    className="rounded-lg border border-border-default overflow-hidden hover:shadow-lg transition-all group"
                  >
                    {/* Post Image */}
                    <div className="h-44 overflow-hidden">
                      <img
                        src={getBlogImage(post.slug)}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    {/* Post Content */}
                    <div className="p-6">
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-ui mb-3 ${categoryColors[post.category] || 'bg-gray-100 text-gray-700'}`}>
                        {post.category}
                      </div>

                      <h3 className="font-display text-lg text-text-dark mb-3 line-clamp-2 group-hover:text-saffron transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-text-muted font-body text-sm mb-4 line-clamp-2">{post.excerpt}</p>

                      <div className="flex flex-wrap gap-3 text-xs text-text-muted mb-4 font-body">
                        <span>{post.author}</span>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <span>{post.readTime} min</span>
                      </div>

                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-2 text-saffron font-ui text-sm hover:gap-3 transition-all"
                      >
                        Read <ArrowRight size={14} />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-border-default rounded-lg p-6"
            >
              <h3 className="font-display text-lg text-text-dark mb-4">Categories</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`text-sm font-body transition-colors ${
                      selectedCategory === null
                        ? 'text-saffron font-semibold'
                        : 'text-text-muted hover:text-saffron'
                    }`}
                  >
                    All Articles
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => setSelectedCategory(category)}
                      className={`text-sm font-body transition-colors ${
                        selectedCategory === category
                          ? 'text-saffron font-semibold'
                          : 'text-text-muted hover:text-saffron'
                      }`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Popular Posts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-border-default rounded-lg p-6"
            >
              <h3 className="font-display text-lg text-text-dark mb-4">Popular Posts</h3>
              <ul className="space-y-4">
                {popularPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group"
                    >
                      <p className="text-sm font-ui text-text-dark group-hover:text-saffron transition-colors line-clamp-2">
                        {post.title}
                      </p>
                      <p className="text-xs text-text-muted mt-1">{post.author}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Free Trial CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-saffron-light/20 border-2 border-saffron rounded-lg p-6 text-center"
            >
              <h3 className="font-display text-lg text-text-dark mb-2">Ready to Practice?</h3>
              <p className="text-sm text-text-muted font-body mb-4">
                Take your first class free and experience yoga firsthand.
              </p>
              <button className="w-full py-2 px-4 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all text-sm">
                Book Free Trial
              </button>
            </motion.div>

            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border border-border-default rounded-lg p-6"
            >
              <h3 className="font-display text-lg text-text-dark mb-3">Weekly Newsletter</h3>
              <p className="text-sm text-text-muted font-body mb-4">
                Get yoga tips, philosophy insights, and studio updates delivered to your inbox.
              </p>

              {subscribed ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                  <div className="flex items-center justify-center gap-2 text-green-700 font-ui">
                    <Check size={16} />
                    <span className="text-sm">Thanks for subscribing!</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-border-default rounded-lg text-sm font-body focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 px-4 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all text-sm"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-saffron-light/20 to-sage-light/20 text-center">
        <h2 className="text-2xl font-display text-text-dark mb-4">Deepen Your Knowledge</h2>
        <p className="text-text-muted mb-6 max-w-2xl mx-auto">
          Combine reading with practice. Join us for classes, workshops, and retreats to experience yoga beyond the page.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="py-3 px-8 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all">
            View Schedule
          </button>
          <button className="py-3 px-8 border-2 border-saffron text-saffron rounded-lg font-ui hover:bg-saffron/5 transition-all">
            Book a Class
          </button>
        </div>
      </section>
    </div>
  );
}
