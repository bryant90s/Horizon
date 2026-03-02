import { motion } from "motion/react";
import { TrendingUp, Users, Zap } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis } from "recharts";

const revenueData = [
  { name: "Mon", value: 12000 },
  { name: "Tue", value: 19000 },
  { name: "Wed", value: 15000 },
  { name: "Thu", value: 22000 },
  { name: "Fri", value: 28000 },
  { name: "Sat", value: 35000 },
  { name: "Sun", value: 32000 },
];

const campaigns = [
  { name: "Weekend Brunch", performance: 94, status: "Active" },
  { name: "Happy Hour", performance: 87, status: "Active" },
  { name: "Date Night", performance: 78, status: "Scheduled" },
];

export function DashboardMockup() {
  return (
    <div className="relative">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 blur-[120px] opacity-40" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        {/* Main dashboard container */}
        <div className="relative rounded-2xl border border-white/10 bg-zinc-900/50 backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <div className="w-2 h-2 rounded-full bg-green-500" />
            </div>
            <div className="text-xs text-zinc-500 font-mono">horizon.app/dashboard</div>
          </div>

          {/* Dashboard content */}
          <div className="p-6 space-y-6">
            {/* Revenue chart */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="rounded-xl border border-white/5 bg-black/30 p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-zinc-400 mb-1">Weekly Revenue</div>
                  <div className="text-2xl font-semibold text-white">$163,000</div>
                </div>
                <div className="flex items-center gap-2 text-green-500 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>+18.2%</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={120}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {/* Campaign performance */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="rounded-xl border border-white/5 bg-black/30 p-5"
              >
                <div className="text-sm text-zinc-400 mb-4">Campaign Performance</div>
                <div className="space-y-3">
                  {campaigns.map((campaign, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-white">{campaign.name}</span>
                        <span className="text-zinc-400">{campaign.performance}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${campaign.performance}%` }}
                          transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
                          className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Guest retention */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="rounded-xl border border-white/5 bg-black/30 p-5"
              >
                <div className="text-sm text-zinc-400 mb-3">Guest Retention</div>
                <div className="flex items-baseline gap-2 mb-4">
                  <div className="text-3xl font-semibold text-white">8.4</div>
                  <div className="text-sm text-zinc-500">/10</div>
                </div>
                <div className="flex items-center gap-2 text-xs text-green-500">
                  <Users className="w-3.5 h-3.5" />
                  <span>+12% vs last month</span>
                </div>
              </motion.div>
            </div>

            {/* AI recommendation */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="rounded-xl border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-5"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white mb-1">AI Recommendation</div>
                  <div className="text-sm text-zinc-400">
                    Launch "Spring Prix Fixe Menu" campaign next Tuesday at 5 PM
                  </div>
                  <div className="text-xs text-green-400 mt-2">Projected lift: +$4,200 this week</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
