import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Copy, Instagram, MessageCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { blogPosts } from '../data/blog';
import Breadcrumbs from '../components/Breadcrumbs';
import LotusDivider from '../components/LotusDivider';

const categoryColors: Record<string, string> = {
  'Yoga Philosophy': 'bg-saffron/10 text-saffron',
  'Breathwork': 'bg-sage/10 text-sage',
  'Asana Guides': 'bg-saffron-light/20 text-saffron-dark',
  'Health & Wellness': 'bg-rose-100/50 text-rose-700',
  'Lifestyle': 'bg-sky-100/50 text-sky-700',
  'Teacher Training': 'bg-amber-100/50 text-amber-700',
  'Holistic Health': 'bg-teal-100/50 text-teal-700',
  'Meditation & Rest': 'bg-indigo-100/50 text-indigo-700',
  'Practice Tips': 'bg-green-100/50 text-green-700',
  'Corporate Wellness': 'bg-blue-100/50 text-blue-700',
};

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-display text-text-dark mb-4">Article not found</h1>
          <button
            onClick={() => navigate('/blog')}
            className="px-6 py-2 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  // Extract headings from content for TOC
  const headings = post.content
    ?.split('\n')
    .filter((line) => line.startsWith('#') && !line.startsWith('##'))
    .map((line) => ({
      id: line.replace(/^#+\s+/, '').toLowerCase().replace(/\s+/g, '-'),
      title: line.replace(/^#+\s+/, ''),
      level: line.match(/^#+/)?.[0].length || 1
    })) || [];

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  const handleWhatsAppShare = () => {
    const text = `Check out this article: ${post.title} on Praana Yoga Blog`;
    const url = `https://wa.me/?text=${encodeURIComponent(text + ' ' + window.location.href)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Breadcrumbs
            items={[
              { label: 'Blog', href: '/blog' },
              { label: post.title }
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            {/* Category */}
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-ui mb-4 ${categoryColors[post.category] || 'bg-gray-100 text-gray-700'}`}>
              {post.category}
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl sm:text-5xl text-text-dark mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-6 text-text-muted font-body mb-6">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-text-dark">{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                {post.readTime} min read
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleWhatsAppShare}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-default hover:bg-cream/30 transition-colors text-sm font-ui"
              >
                <MessageCircle size={16} />
                Share on WhatsApp
              </button>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-default hover:bg-cream/30 transition-colors text-sm font-ui"
              >
                <Copy size={16} />
                Copy Link
              </button>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-default hover:bg-cream/30 transition-colors text-sm font-ui"
              >
                <Instagram size={16} />
                Share
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="prose prose-lg max-w-none"
            >
              {post.content && (
                <div className="blog-content">
                  <ReactMarkdown
                    components={{
                      h1: ({ node, ...props }) => (
                        <h1 className="font-display text-4xl text-text-dark mt-8 mb-4 first:mt-0" {...props} />
                      ),
                      h2: ({ node, ...props }) => (
                        <h2 className="font-display text-2xl text-text-dark mt-8 mb-4" {...props} />
                      ),
                      h3: ({ node, ...props }) => (
                        <h3 className="font-ui text-xl font-semibold text-text-dark mt-6 mb-3" {...props} />
                      ),
                      p: ({ node, ...props }) => (
                        <p className="font-body text-text-muted leading-relaxed mb-4" {...props} />
                      ),
                      ul: ({ node, ...props }) => (
                        <ul className="list-disc list-inside space-y-2 mb-4 text-text-muted font-body" {...props} />
                      ),
                      ol: ({ node, ...props }) => (
                        <ol className="list-decimal list-inside space-y-2 mb-4 text-text-muted font-body" {...props} />
                      ),
                      li: ({ node, ...props }) => (
                        <li className="text-text-muted" {...props} />
                      ),
                      blockquote: ({ node, ...props }) => (
                        <blockquote
                          className="border-l-4 border-saffron pl-6 py-2 mb-6 italic text-text-muted bg-saffron/5"
                          {...props}
                        />
                      ),
                      code: ({ node, ...props }) => (
                        <code className="bg-cream/50 px-2 py-1 rounded font-mono text-sm text-saffron-dark" {...props} />
                      ),
                      pre: ({ node, ...props }) => (
                        <pre className="bg-cream/50 p-4 rounded-lg overflow-x-auto mb-4" {...props} />
                      ),
                      table: ({ node, ...props }) => (
                        <table className="w-full border-collapse mb-6" {...props} />
                      ),
                      thead: ({ node, ...props }) => (
                        <thead className="bg-cream/30" {...props} />
                      ),
                      th: ({ node, ...props }) => (
                        <th className="border border-border-default px-4 py-2 text-left font-ui font-semibold" {...props} />
                      ),
                      td: ({ node, ...props }) => (
                        <td className="border border-border-default px-4 py-2 font-body text-text-muted" {...props} />
                      ),
                      tr: ({ node, ...props }) => (
                        <tr className="hover:bg-cream/10" {...props} />
                      ),
                      a: ({ node, ...props }) => (
                        <a className="text-saffron hover:text-saffron-dark underline" {...props} />
                      ),
                      img: ({ node, ...props }) => (
                        <img className="max-w-full h-auto rounded-lg my-6" {...props} />
                      )
                    }}
                  >
                    {post.content}
                  </ReactMarkdown>
                </div>
              )}
            </motion.div>

            {/* Share Section after Content */}
            <LotusDivider />

            {/* CTA Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-saffron-light/20 to-sage-light/20 rounded-lg p-8 text-center my-12"
            >
              <h3 className="font-display text-2xl text-text-dark mb-3">Ready to start your practice?</h3>
              <p className="text-text-muted font-body mb-6">
                Book a free trial class and experience the teachings firsthand with our expert instructors.
              </p>
              <button className="inline-block py-3 px-8 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all">
                Book a Free Trial Class
              </button>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Table of Contents */}
            {headings.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="sticky top-32 border border-border-default rounded-lg p-6"
              >
                <h3 className="font-display text-lg text-text-dark mb-4">Table of Contents</h3>
                <ul className="space-y-2">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className="text-sm text-saffron hover:text-saffron-dark transition-colors font-body"
                      >
                        {heading.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Tags */}
            {post.tags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="border border-border-default rounded-lg p-6"
              >
                <h3 className="font-display text-lg text-text-dark mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-cream/30 text-text-dark rounded-full text-xs font-ui hover:bg-cream-dark transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Author Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-border-default rounded-lg p-6"
            >
              <h3 className="font-ui text-text-dark font-semibold mb-2">About the Author</h3>
              <p className="text-sm text-text-muted font-body">
                {post.author} is a certified yoga instructor at Praana Yoga Studio with expertise in {post.category.toLowerCase()}.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <>
          <LotusDivider />
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-display text-center text-text-dark mb-12">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost, idx) => (
                  <motion.div
                    key={relatedPost.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="rounded-lg border border-border-default overflow-hidden hover:shadow-lg transition-all group"
                  >
                    {/* Image Placeholder */}
                    <div className="h-40 bg-gradient-to-br from-saffron-light/30 to-sage-light/30 flex items-center justify-center">
                      <Calendar size={24} className="text-saffron/40" />
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className={`inline-block px-2 py-0.5 rounded-full text-xs font-ui mb-2 ${categoryColors[relatedPost.category] || 'bg-gray-100 text-gray-700'}`}>
                        {relatedPost.category}
                      </div>
                      <h3 className="font-ui text-text-dark font-semibold line-clamp-2 mb-2 group-hover:text-saffron transition-colors">
                        {relatedPost.title}
                      </h3>
                      <p className="text-xs text-text-muted font-body mb-3">
                        {relatedPost.author} • {relatedPost.readTime} min
                      </p>
                      <a
                        href={`/blog/${relatedPost.slug}`}
                        className="text-saffron text-sm font-ui hover:underline"
                      >
                        Read More →
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
