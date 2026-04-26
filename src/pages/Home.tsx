import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Users, 
  TrendingUp, 
  CreditCard, 
  Bell,
  BarChart3,
  CheckCircle,
  Star,
  ArrowRight,
  Zap,
  Shield,
  Clock
} from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Lead Pipeline',
    description: 'Track every prospect from first touch to signed membership. Never lose a lead again.'
  },
  {
    icon: Bell,
    title: 'Automated Follow-ups',
    description: 'SMS and email reminders for trial expirations, no-shows, and renewal campaigns.'
  },
  {
    icon: CreditCard,
    title: 'Membership Billing',
    description: 'Track member status, payment history, and renewal dates in one place.'
  },
  {
    icon: BarChart3,
    title: 'Dashboard & Reports',
    description: 'See lead sources, conversion rates, and monthly recurring revenue at a glance.'
  },
  {
    icon: Zap,
    title: 'Quick Setup',
    description: 'Get started in minutes. Import your existing members and start growing.'
  }
]

const testimonials = [
  {
    quote: "GymFlow doubled our trial-to-member conversion in just 3 months. The follow-up automation alone was worth it.",
    name: "Sarah Mitchell",
    role: "Owner, CrossFit Pinnacle",
    gym: "Edinburgh, UK"
  },
  {
    quote: "Finally, a CRM that actually understands independent gyms. Simple, focused, and it works.",
    name: "Mike Thompson",
    role: "Owner, FitFirst Studios",
    gym: "Manchester, UK"
  },
  {
    quote: "We were using spreadsheets and missing half our leads. GymFlow changed everything.",
    name: "Emma Clarke",
    role: "Manager, Wellness Collective",
    gym: "Bristol, UK"
  }
]

const pricingPlans = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for small gyms getting started with CRM.',
    features: [
      'Up to 100 members',
      '1 location',
      'Basic lead pipeline',
      'Email support',
      'Basic reporting'
    ]
  },
  {
    name: 'Pro',
    price: 59,
    description: 'For growing gyms ready to scale their member base.',
    features: [
      'Unlimited members',
      'Automated follow-ups',
      'Billing tracking',
      'Priority email support',
      'Advanced reporting',
      'Custom fields'
    ],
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
      'Dedicated account manager',
      'SLA guarantee',
      'Custom onboarding'
    ]
  }
]

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
                  <Zap className="w-4 h-4" />
                  Built for Independent Gyms
                </div>
                
                <h1 className="text-5xl sm:text-7xl lg:text-9xl font-extrabold text-charcoal leading-none tracking-tight mb-6">
                  Turn More<br />
                  Leads Into<br />
                  <span className="text-accent">Members.</span>
                </h1>
                
                <p className="text-xl sm:text-2xl text-muted max-w-lg mb-8">
                  Less Admin, More Gains. The simple CRM that helps independent gyms track leads, automate follow-ups, and grow their member base.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-accent hover:bg-accent-light text-white text-lg font-bold transition-colors"
                  >
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  <Link
                    to="/pricing"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-2xl border-2 border-gray-200 hover:border-primary text-charcoal text-lg font-bold transition-colors"
                  >
                    View Pricing
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Hero Visual - Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="bg-light-bg rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-charcoal mb-4">Lead Pipeline</h3>
                  <div className="space-y-3">
                    {['New Lead', 'Trial Started', 'Negotiating', 'Signed'].map((stage, i) => (
                      <div key={stage} className="flex items-center justify-between p-3 bg-white rounded-xl">
                        <span className="text-sm font-medium text-charcoal">{stage}</span>
                        <span className={`text-sm font-bold px-3 py-1 rounded-full ${i === 0 ? 'bg-blue-100 text-blue-600' : i === 1 ? 'bg-purple-100 text-purple-600' : i === 2 ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                          {[12, 8, 5, 23][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Conversion Rate</p>
                    <p className="text-lg font-bold text-charcoal">34%</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Active Members</p>
                    <p className="text-lg font-bold text-charcoal">847</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-light-bg py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, label: 'GDPR Compliant', sub: 'Your data is safe' },
              { icon: Clock, label: '5-Minute Setup', sub: 'Import & go' },
              { icon: Users, label: '2,500+ Gyms', sub: 'Across UK & US' },
              { icon: Star, label: '4.9/5 Rating', sub: 'From gym owners' }
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal">{label}</p>
                  <p className="text-sm text-muted">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-6xl font-extrabold text-charcoal mb-4">
              Everything You Need to Grow
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Built specifically for independent gym owners. No bloat, no complexity — just the tools that actually help you get more members.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group p-8 rounded-3xl bg-light-bg hover:bg-accent/5 transition-colors border border-gray-100"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-charcoal mb-3">{title}</h3>
                <p className="text-muted leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-6xl font-extrabold text-charcoal mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              No setup fees. No hidden charges. Cancel anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map(({ name, price, description, features: planFeatures, popular }) => (
              <div
                key={name}
                className={`relative p-8 rounded-3xl ${
                  popular ? 'bg-white ring-2 ring-accent shadow-xl' : 'bg-white border border-gray-100'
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
                  {planFeatures.map((feature) => (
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
                      : 'bg-light-bg hover:bg-gray-200 text-charcoal'
                  }`}
                >
                  Start Free Trial
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-6xl font-extrabold text-charcoal mb-4">
              Loved by Gym Owners
            </h2>
            <p className="text-xl text-muted">
              Join thousands of gym owners who transformed their business with GymFlow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(({ quote, name, role, gym }) => (
              <div key={name} className="p-8 rounded-3xl bg-light-bg border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-charcoal text-lg mb-6 leading-relaxed">"{quote}"</p>
                <div>
                  <p className="font-bold text-charcoal">{name}</p>
                  <p className="text-sm text-muted">{role}</p>
                  <p className="text-sm text-accent">{gym}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white mb-6">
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
