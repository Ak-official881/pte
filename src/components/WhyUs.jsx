import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Ruler, Clock, Recycle } from 'lucide-react';

const reasons = [
  {
    title: "Uncompromising Quality",
    desc: "ISO 9001 certified processes with microscopic quality checks at every stage.",
    icon: ShieldCheck
  },
  {
    title: "Extreme Precision",
    desc: "Our machinery is calibrated to deliver accuracies matching aerospace standards.",
    icon: Ruler
  },
  {
    title: "Agile Production",
    desc: "From rapid prototyping to mass delivery in half the industry standard time.",
    icon: Clock
  },
  {
    title: "Sustainable Practices",
    desc: "Eco-friendly material sourcing and zero-waste manufacturing initiatives.",
    icon: Recycle
  }
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-slate-900 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 items-center">
        
        <div className="lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Why Engineers Choose PTE
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              We understand that in the manufacturing world, a single micron out of place can compromise an entire system. Our facility is designed around achieving absolute perfection repeatedly.
            </p>
            
            <div className="space-y-6">
              {reasons.map((reason, idx) => {
                const Icon = reason.icon;
                return (
                  <div key={reason.title} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{reason.title}</h4>
                      <p className="text-slate-400 text-sm">{reason.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>

        <div className="lg:w-1/2 w-full relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square relative rounded-3xl overflow-hidden glass-panel border-2 border-slate-700/50 p-2"
          >
             <div className="absolute inset-2 rounded-2xl overflow-hidden">
               {/* Stand-in for precision measuring tool/CMM machine */}
               <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center mix-blend-luminosity opacity-40"></div>
               <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent"></div>
             </div>

             <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-32 h-32 rounded-full border border-primary/30 flex items-center justify-center animate-pulse">
                   <div className="w-24 h-24 rounded-full border border-primary/60 flex items-center justify-center">
                     <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_15px_#3B82F6]"></div>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
