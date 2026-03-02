import { ArrowRight, Play } from "lucide-react";
import { DashboardMockup } from "./DashboardMockup";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '64px 64px'
      }} />

      <div className="relative max-w-[1400px] mx-auto px-8 py-24 w-full">
        <div className="grid grid-cols-12 gap-12 items-center">
          {/* Left side - Content */}
          <div className="col-span-12 lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h1 className="text-[56px] leading-[1.1] font-semibold tracking-tight text-white">
                Revenue Intelligence for Restaurants.
              </h1>
              <p className="text-xl text-zinc-400 leading-relaxed max-w-lg">
                The unified growth platform that turns traffic into predictable revenue.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button className="group px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 flex items-center gap-2">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-all border border-white/10 hover:border-white/20 flex items-center gap-2">
                <Play className="w-4 h-4" />
                View Demo
              </button>
            </div>
          </div>

          {/* Right side - Dashboard mockup */}
          <div className="col-span-12 lg:col-span-7">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
