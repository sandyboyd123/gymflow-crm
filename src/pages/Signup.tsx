import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Dumbbell, Mail, Lock, Eye, EyeOff, Building } from 'lucide-react'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [gymName, setGymName] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Supabase auth would go here
    console.log('Signup:', email, password, gymName)
  }

  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center p-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-charcoal">
              Gym<span className="text-accent">Flow</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold text-charcoal text-center mb-2">Start your free trial</h1>
          <p className="text-muted text-center mb-8">14 days free, no credit card required</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Gym Name */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Gym Name</label>
              <div className="relative">
                <Building className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={gymName}
                  onChange={(e) => setGymName(e.target.value)}
                  placeholder="CrossFit Pinnacle"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-light-bg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-charcoal"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Email</label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@gym.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-light-bg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-charcoal"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Password</label>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full pl-12 pr-12 py-3 rounded-xl bg-light-bg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-charcoal"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-xs text-muted mt-2">Must be at least 8 characters</p>
            </div>

            {/* Terms */}
            <p className="text-xs text-muted text-center">
              By signing up, you agree to our{' '}
              <a href="#" className="text-accent">Terms of Service</a> and{' '}
              <a href="#" className="text-accent">Privacy Policy</a>
            </p>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-accent hover:bg-accent-light text-white font-bold text-lg transition-colors"
            >
              Start Free Trial
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-sm text-muted">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Login Link */}
          <p className="text-center text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-accent hover:text-accent-light font-semibold">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
