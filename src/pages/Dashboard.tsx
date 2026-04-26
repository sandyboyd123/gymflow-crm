import { motion } from 'framer-motion'
import { 
  Users, 
  TrendingUp, 
  CreditCard, 
  Plus,
  Search,
  Filter,
  MoreVertical,
  UserCheck
} from 'lucide-react'

const leads = [
  { id: 1, name: 'James Wilson', email: 'james.w@email.com', stage: 'New Lead', source: 'Google Ads', created: '2 days ago' },
  { id: 2, name: 'Emily Roberts', email: 'emily.r@email.com', stage: 'Trial Started', source: 'Instagram', created: '5 days ago' },
  { id: 3, name: 'Tom Bradley', email: 'tom.b@email.com', stage: 'Negotiating', source: 'Referral', created: '1 week ago' },
  { id: 4, name: 'Sophie Chen', email: 'sophie.c@email.com', stage: 'Signed', source: 'Facebook', created: '2 weeks ago' },
  { id: 5, name: 'Marcus Johnson', email: 'marcus.j@email.com', stage: 'New Lead', source: 'Website', created: '1 day ago' },
  { id: 6, name: 'Anna Williams', email: 'anna.w@email.com', stage: 'Trial Started', source: 'Google Ads', created: '3 days ago' },
]

const stages = ['New Lead', 'Trial Started', 'Negotiating', 'Signed']

const pipelineStats = {
  totalLeads: 48,
  conversionRate: 34,
  activeMembers: 847,
  mrr: 38450
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-light-bg">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-charcoal">Dashboard</h1>
              <p className="text-sm text-muted">Welcome back! Here's your gym overview.</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent hover:bg-accent-light text-white text-sm font-semibold transition-colors">
              <Plus className="w-4 h-4" />
              Add Lead
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <p className="text-3xl font-extrabold text-charcoal">{pipelineStats.totalLeads}</p>
            <p className="text-sm text-muted">Total Leads</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white rounded-2xl p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">+8%</span>
            </div>
            <p className="text-3xl font-extrabold text-charcoal">{pipelineStats.conversionRate}%</p>
            <p className="text-sm text-muted">Conversion Rate</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">+23</span>
            </div>
            <p className="text-3xl font-extrabold text-charcoal">{pipelineStats.activeMembers}</p>
            <p className="text-sm text-muted">Active Members</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-white rounded-2xl p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-accent" />
              </div>
              <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">+15%</span>
            </div>
            <p className="text-3xl font-extrabold text-charcoal">£{pipelineStats.mrr.toLocaleString()}</p>
            <p className="text-sm text-muted">Monthly Revenue</p>
          </motion.div>
        </div>

        {/* Lead Pipeline */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-charcoal">Lead Pipeline</h2>
              <p className="text-sm text-muted">Track your prospects through the sales process</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  placeholder="Search leads..."
                  className="pl-10 pr-4 py-2 rounded-xl bg-light-bg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 w-64"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-light-bg hover:bg-gray-200 text-charcoal text-sm font-medium transition-colors">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>
          </div>

          {/* Pipeline Columns */}
          <div className="grid grid-cols-1 md:grid-cols-4 divide-x divide-gray-100">
            {stages.map((stage) => {
              const stageLeads = leads.filter(l => l.stage === stage)
              return (
                <div key={stage} className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-charcoal">{stage}</h3>
                    <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                      stage === 'New Lead' ? 'bg-blue-100 text-blue-600' :
                      stage === 'Trial Started' ? 'bg-purple-100 text-purple-600' :
                      stage === 'Negotiating' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {stageLeads.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {stageLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className="p-4 rounded-xl bg-light-bg hover:bg-gray-100 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <p className="font-semibold text-charcoal">{lead.name}</p>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreVertical className="w-4 h-4 text-muted" />
                          </button>
                        </div>
                        <p className="text-sm text-muted mb-3">{lead.email}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted">{lead.source}</span>
                          <span className="text-xs text-muted">{lead.created}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Members Table */}
        <div className="mt-8 bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-charcoal">Recent Members</h2>
            <p className="text-sm text-muted">Your latest member sign-ups and renewals</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-light-bg">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-charcoal">Name</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-charcoal">Email</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-charcoal">Status</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-charcoal">Renewal Date</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-charcoal">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { name: 'Sophie Chen', email: 'sophie.c@email.com', status: 'Active', renewal: '15 May 2026', value: '£59/mo' },
                  { name: 'Marcus Johnson', email: 'marcus.j@email.com', status: 'Trial', renewal: '2 May 2026', value: 'Trial' },
                  { name: 'Anna Williams', email: 'anna.w@email.com', status: 'Active', renewal: '28 Apr 2026', value: '£59/mo' },
                  { name: 'James Wilson', email: 'james.w@email.com', status: 'Active', renewal: '20 Apr 2026', value: '£99/mo' },
                ].map((member) => (
                  <tr key={member.email} className="hover:bg-light-bg transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium text-charcoal">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted">{member.email}</td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                        member.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                      }`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted">{member.renewal}</td>
                    <td className="px-6 py-4 font-semibold text-charcoal">{member.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
