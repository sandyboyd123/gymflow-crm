import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight, Shield, Clock, Users } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for small gyms getting started with CRM.',
    features: [
      'Up to 100 members',
      '1 location',
      'Basic lead pipeline',
      'Email support',
      'Basic reporting',
      '1,000 automated actions/mo'
    ],
    cta: 'Start Free Trial'
  },
  {
    name: 'Pro',
    price: 59,
    description: 'For growing gyms ready to scale their member base.',
    features: [
      'Unlimited members',
      'Automated follow-ups (SMS & email)',
      'Billing tracking',
      'Priority email support',
      'Advanced reporting',
      'Custom fields',
      '10,000 automated actions/mo'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Scale',
    price: 99,
    description: 'For multi-location gyms needing enterprise features.',
    features: [
      'Everything in Pro',
      'Multi-location support',
      'Custom integrations',
      'API access',
      'Dedicated account manager',
      'SLA guarantee',
      'Unlimited automated actions'
    ],
    cta: 'Contact Sales'
  }
]

const faqs = [
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, you can cancel your subscription at any time. No questions asked, no cancellation fees.'
  },
  {
    q: 'Do I need a credit card to start?',
    a: 'No! You get a 14-day free trial with no credit card required. After that, choose your plan.'
  },
  {
    q: 'Can I switch plans later?',
    a: 'Absolutely. Upgrade or downgrade your plan at any time. Changes take effect immediately.'
  },
  {
    q: 'Is my gym data secure?',
    a: 'Yes. We use bank-level encryption, GDPR compliant, and your data is never shared with third parties.'
  },
  {
    q: 'Do you offer support?',
    a: 'Yes! Starter gets email support, Pro gets priority email support, and Scale gets a dedicated account manager.'
  }
]

export default function Pricing() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl sm:text-7xl font-extrabold text-charcoal mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              No setup fees. No hidden charges. Cancel anytime. Start growing your gym today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map(({ name, price, description, features, cta, popular }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`relative p-8 rounded-3xl ${
                  popular ? 'bg-white ring-2 ring-accent shadow-2xl' : 'bg-light-bg border border-gray-100'
                }`}
              >
                {popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-white text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-charcoal mb-2">{name}</h3>
                <p className="text-muted text-sm mb-6">{description}</p>
                <div className="mb-6">
                  <span className="text-5xl font-extrabold text-charcoal">£{price}</span>
                  <span className="text-muted">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-charcoal">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`block w-full py-4 rounded-2xl text-center font-bold transition-colors ${
                    popular
                      ? 'bg-accent hover:bg-accent-light text-white'
                      : 'bg-white hover:bg-gray-100 text-charcoal border border-gray-200'
                  }`}
                >
                  {cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'GDPR Compliant', desc: 'Your member data is encrypted and fully compliant with UK data protection laws.' },
              { icon: Clock, title: '14-Day Free Trial', desc: 'Try GymFlow risk-free for 14 days. No credit card required.' },
              { icon: Users, title: '2,500+ Gyms', desc: 'Join thousands of independent gyms across the UK and US.' }
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-100">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">{title}</h3>
                  <p className="text-sm text-muted">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-extrabold text-charcoal text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map(({ q, a }) => (
              <div key={q} className="p-6 rounded-2xl bg-light-bg border border-gray-100">
                <h3 className="text-lg font-bold text-charcoal mb-2">{q}</h3>
                <p className="text-muted">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
            Ready to Grow Your Gym?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Start your 14-day free trial today. No credit card required.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-10 py-5 rounded-2xl bg-white hover:bg-gray-100 text-primary text-lg font-bold transition-colors"
          >
            Start Free Trial
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
