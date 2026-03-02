import { Blocks, Database, TrendingDown } from "lucide-react";

const problems = [
  {
    icon: Blocks,
    title: "Fragmented tools",
    description: "Switching between multiple platforms. No single source of truth.",
  },
  {
    icon: Database,
    title: "Disconnected data",
    description: "Customer insights scattered. Revenue attribution impossible.",
  },
  {
    icon: TrendingDown,
    title: "Unpredictable revenue",
    description: "Guessing what works. No way to forecast or optimize.",
  },
];

export function ProblemSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      
      <div className="relative max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-semibold text-white mb-4">
            Marketing tools weren't built for restaurants.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                <div className="relative rounded-2xl border border-white/5 bg-zinc-900/30 p-8 h-full hover:border-white/10 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-zinc-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {problem.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
