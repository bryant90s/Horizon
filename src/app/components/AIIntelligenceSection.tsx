import { motion } from "motion/react";
import { Sparkles, TrendingUp } from "lucide-react";

export function AIIntelligenceSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Dark background with grid */}
      <div className="absolute inset-0 bg-zinc-950" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
        backgroundSize: '48px 48px'
      }} />

      <div className="relative max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-semibold text-white mb-4">
            AI That Understands Your Business.
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900/80 to-black/80 backdrop-blur-xl overflow-hidden">
            {/* Subtle glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 blur-xl opacity-50" />
            
            <div className="relative grid md:grid-cols-2 gap-0 divide-x divide-white/10">
              {/* Left side - Suggestion */}
              <div className="p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="text-sm font-medium text-zinc-400">AI Insight</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-zinc-500 mb-2">Suggested Campaign</div>
                    <div className="text-2xl font-semibold text-white">
                      Weekend Brunch Push
                    </div>
                  </div>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
                      <div className="text-sm text-zinc-300">
                        Target Saturday & Sunday 9 AM – 12 PM slots
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
                      <div className="text-sm text-zinc-300">
                        Focus on lapsed guests from Q4
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
                      <div className="text-sm text-zinc-300">
                        Offer: 15% off parties of 4+
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right side - Results */}
              <div className="p-10 bg-gradient-to-br from-green-500/5 to-blue-500/5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-sm font-medium text-zinc-400">Projected Impact</div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="text-sm text-zinc-500 mb-2">Revenue Lift</div>
                    <div className="text-4xl font-semibold text-green-400">
                      +12%
                    </div>
                    <div className="text-sm text-zinc-400 mt-1">
                      $8,400 additional revenue
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="rounded-lg bg-white/5 p-4">
                      <div className="text-xs text-zinc-500 mb-1">Expected Reach</div>
                      <div className="text-xl font-semibold text-white">2,840</div>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <div className="text-xs text-zinc-500 mb-1">Conv. Rate</div>
                      <div className="text-xl font-semibold text-white">8.2%</div>
                    </div>
                  </div>

                  <div className="text-xs text-zinc-500 pt-2">
                    Based on historical performance and market trends
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
