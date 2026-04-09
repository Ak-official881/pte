import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Users, Factory } from 'lucide-react';

const stats = [
  { label: 'Years of Excellence', value: '30+', icon: TrendingUp },
  { label: 'Skilled Professionals', value: '500+', icon: Users },
  { label: 'Manufacturing Units', value: '4', icon: Factory },
  { label: 'Global Clients', value: '50+', icon: Target },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
              Forging the Future
            </h2>
            <p className="text-slate-400 max-w-2xl text-lg">
              Precision Tech Enterprises has been at the forefront of industrial manufacturing since 1994, 
              delivering unparalleled quality and engineering excellence to top-tier global brands.
            </p>
          </div>
          <div className="hidden lg:block text-right">
            <span className="text-8xl font-display font-black text-slate-800/50 leading-none">
              EST. 1986
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <p className="text-slate-300 leading-relaxed text-lg">
              Precision Tech Enterprises was founded in February 1986, beginning with the manufacturing of small plastic automotive components on manually operated machines.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Over the years, we have continually adopted new technologies, diversifying our product range and extending our manufacturing capabilities. Today, PTE boasts profound expertise in Product Design, Injection Moulds, Sheet Metal Components, and complex Decorative Processes.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div 
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 rounded-2xl bg-slate-900 border border-slate-800"
                  >
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm font-medium text-slate-400">{stat.label}</div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 h-full content-center">
            {[
              { img: 'https://www.pte-india.com/images/aboutus/newdelhi.png', name: 'New Delhi Office' },
              { img: 'https://www.pte-india.com/images/aboutus/gurgaon.png', name: 'Gurgaon Plant' },
              { img: 'https://www.pte-india.com/images/aboutus/greaternoida.png', name: 'Greater Noida Plant' },
              { img: 'https://www.pte-india.com/images/aboutus/manesar.png', name: 'Manesar Plant' },
            ].map((loc, idx) => (
              <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden glass-panel group">
                <div 
                  className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-70 group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-500 group-hover:scale-110" 
                  style={{ backgroundImage: `url(${loc.img})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-4 w-full z-10">
                  <h4 className="text-xs md:text-sm font-display font-bold text-white text-center tracking-wider">{loc.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
