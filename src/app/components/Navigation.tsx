import { motion } from "motion/react";

export function Navigation() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-xl"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-12">
            <div className="text-xl font-semibold text-white">Horizon</div>
            
            {/* Nav links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Features
              </a>
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Customers
              </a>
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Resources
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button className="text-sm text-zinc-400 hover:text-white transition-colors">
              Sign In
            </button>
            <button className="px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
