import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { membershipTiers, addOnPasses } from '../data/memberships';
import LotusDivider from '../components/LotusDivider';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Can I pause my membership?',
    answer: 'Yes, you can pause your membership for up to 2 months per year. This is perfect if you\'re traveling or need a temporary break. Contact us to arrange your pause.'
  },
  {
    question: 'Do unused classes roll over to the next month?',
    answer: 'Unlimited memberships are valid for the subscription period only. However, with our Quarterly and Annual plans, you get extended benefits and access to additional perks.'
  },
  {
    question: 'Is there a student discount?',
    answer: 'Yes! Students with valid ID get 20% off all memberships. Bring your student ID to the studio to enroll in our Student Special plan.'
  },
  {
    question: 'What about senior discounts?',
    answer: 'Seniors (60+) receive 15% off all memberships. We also offer specialized gentle and therapeutic yoga classes designed for seniors.'
  },
  {
    question: 'Do you have family plans?',
    answer: 'We offer special family packages for 3 or more family members. Contact us for custom pricing on family memberships and group discounts.'
  }
];

export default function MembershipsPage() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sage-light/30 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl sm:text-6xl font-display text-saffron-dark mb-6">
              Invest in your practice
            </h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Choose a membership plan that fits your lifestyle and budget. All memberships include studio access, workshops, and community support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Membership Plans</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {membershipTiers.map((tier, idx) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative rounded-lg overflow-hidden transition-all ${
                  tier.isPopular
                    ? 'ring-2 ring-saffron shadow-lg scale-105'
                    : 'border border-border-default hover:shadow-lg'
                } bg-white`}
              >
                {/* Popular Badge */}
                {tier.isPopular && (
                  <div className="absolute top-0 right-0 bg-saffron text-white px-4 py-1 text-sm font-ui rounded-bl-lg">
                    Popular
                  </div>
                )}

                {/* Content */}
                <div className="p-6 flex flex-col h-full">
                  <h3 className="font-display text-2xl text-text-dark mb-2">{tier.name}</h3>
                  <p className="text-sm text-text-muted font-ui mb-4">{tier.duration}</p>

                  {/* Price */}
                  <div className="mb-6">
                    <p className="text-4xl font-display text-saffron">₹{tier.price.toLocaleString()}</p>
                    {tier.pricePerClass > 0 && (
                      <p className="text-sm text-text-muted font-body">
                        ₹{tier.pricePerClass} per class
                      </p>
                    )}
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3 mb-6 flex-1">
                    {tier.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex gap-3 items-start">
                        <Check size={18} className="text-saffron flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-text-dark font-body">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-2 px-4 rounded-lg font-ui transition-all ${
                      tier.isPopular
                        ? 'bg-saffron text-white hover:bg-saffron-dark'
                        : 'border border-saffron text-saffron hover:bg-saffron/5'
                    }`}
                  >
                    Choose Plan
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Add-On Passes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Add-On Passes</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-border-default">
                  <th className="text-left py-4 px-4 font-display text-text-dark">Pass</th>
                  <th className="text-left py-4 px-4 font-display text-text-dark">Description</th>
                  <th className="text-center py-4 px-4 font-display text-text-dark">Classes</th>
                  <th className="text-center py-4 px-4 font-display text-text-dark">Valid For</th>
                  <th className="text-right py-4 px-4 font-display text-text-dark">Price</th>
                  <th className="text-right py-4 px-4 font-display text-text-dark">Per Class</th>
                </tr>
              </thead>
              <tbody>
                {addOnPasses.map((pass) => (
                  <tr
                    key={pass.id}
                    className="border-b border-border-default hover:bg-cream/30 transition-colors"
                  >
                    <td className="py-4 px-4 font-ui text-text-dark font-semibold">{pass.name}</td>
                    <td className="py-4 px-4 text-sm text-text-muted font-body">{pass.description}</td>
                    <td className="py-4 px-4 text-center text-text-dark font-body">{pass.classes}</td>
                    <td className="py-4 px-4 text-center text-text-muted font-body">{pass.validDays} days</td>
                    <td className="py-4 px-4 text-right font-display text-saffron">
                      ₹{pass.price.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right text-sm text-text-muted font-body">
                      ₹{pass.pricePerClass}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <LotusDivider />

      {/* Corporate Wellness */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-saffron-light/20 to-sage-light/20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-display text-text-dark mb-6">Bring Yoga to Your Team</h2>
            <p className="text-text-muted font-body mb-8 text-lg">
              Corporate wellness programs designed to reduce employee stress, improve focus, and create a healthier workplace culture.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {[
                { title: 'On-Site Classes', desc: 'Yoga sessions at your office, morning or evening' },
                { title: 'Flexible Scheduling', desc: 'Work around your team\'s calendar and preferences' },
                { title: 'Customized Programs', desc: 'Tailor practices to your team\'s specific needs' },
                { title: 'Corporate Pricing', desc: 'Special rates for group memberships and packages' }
              ].map((service, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-white">
                  <h3 className="font-ui text-text-dark font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-text-muted font-body">{service.desc}</p>
                </div>
              ))}
            </div>

            <button className="inline-block py-3 px-8 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all">
              Request Corporate Quote
            </button>
          </motion.div>
        </div>
      </section>

      <LotusDivider />

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-display text-center text-text-dark mb-12">Membership FAQs</h2>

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
        <h2 className="text-2xl font-display text-text-dark mb-4">Ready to join our community?</h2>
        <p className="text-text-muted mb-6 max-w-2xl mx-auto">
          Start your journey with a free trial class. No commitment required.
        </p>
        <button className="inline-block py-3 px-8 bg-saffron text-white rounded-lg font-ui hover:bg-saffron-dark transition-all">
          Book a Free Trial Class
        </button>
      </section>
    </div>
  );
}
