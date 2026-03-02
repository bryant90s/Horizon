import { motion } from "motion/react";
import { Globe, Mail, Calendar, TrendingUp, Heart, Image } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Website Automation",
    description: "Dynamic menus, events, and offers. Always current, zero manual updates.",
  },
  {
    icon: Mail,
    title: "Email & SMS Marketing",
    description: "Personalized campaigns triggered by guest behavior and preferences.",
  },
  {
    icon: Calendar,
    title: "Catering & Event Management",
    description: "Automated booking flows. Revenue tracking. Lead nurturing built-in.",
  },
  {
    icon: TrendingUp,
    title: "AI Revenue Forecasting",
    description: "Predict demand patterns. Optimize pricing and promotions with confidence.",
  },
  {
    icon: Heart,
    title: "Guest Retention Scoring",
    description: "Know who's at risk of churning. Re-engage with precision campaigns.",
  },
  {
    icon: Image,
    title: "Digital Media Management",
    description: "Centralized asset library. Brand consistency across all channels.",
  },
];

export function SolutionSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
      
      <div className="relative max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-semibold text-white mb-4">
            One platform. Total visibility.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative rounded-2xl border border-white/5 bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 p-8 h-full hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden">
                  {/* Subtle glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all duration-300" />
                  
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center mb-6 group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all">
                      <Icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
