import { motion } from "motion/react";

const logos = [
  "Olive & Thyme",
  "Harbor Grill",
  "The Edison",
  "Copper & Oak",
  "Stellina",
  "Garden House",
];

export function SocialProofSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      
      <div className="relative max-w-[1400px] mx-auto px-8">
        {/* Logos */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="text-sm text-zinc-500 uppercase tracking-wider">
              Trusted by leading restaurants
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {logos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-center"
              >
                <div className="text-zinc-600 font-semibold text-sm tracking-wide">
                  {logo}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative rounded-2xl border border-white/10 bg-zinc-900/30 p-12 text-center">
            <div className="absolute -inset-px bg-gradient-to-r from-blue-500/10 via-transparent to-purple-500/10 rounded-2xl -z-10" />
            
            <div className="mb-6">
              <svg
                className="w-10 h-10 text-blue-500/30 mx-auto"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            
            <blockquote className="text-2xl text-white leading-relaxed mb-8">
              Horizon helped us increase recurring guest revenue by 22% in 90 days.
            </blockquote>
            
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                <span className="text-white font-medium">SM</span>
              </div>
              <div className="text-left">
                <div className="text-white font-medium">Sarah Mitchell</div>
                <div className="text-sm text-zinc-500">Owner, Copper & Oak</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
