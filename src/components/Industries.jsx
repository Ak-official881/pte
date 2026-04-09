import React from 'react';
import { motion } from 'framer-motion';

const industries = [
  {
    name: "Design & Engineering",
    image: "https://www.pte-india.com/images/design/design1.png",
    desc: "Comprehensive product design utilizing AutoCad, UniGraphics, SolidWorks, and Mouldflow."
  },
  {
    name: "Tool Room",
    image: "https://www.pte-india.com/images/tools/tool1.png",
    desc: "In-house fabrication with high-endurance CNC Machine Centers, Wire Cut, and EDM."
  },
  {
    name: "Injection Molding",
    image: "https://www.pte-india.com/images/Production/produc1.png",
    desc: "High-volume plastic molding solutions ranging from precise 10T up to heavy 750T capacities."
  },
  {
    name: "Electroplating & Finishing",
    image: "https://www.pte-india.com/images/plating2.jpg",
    desc: "Advanced multi-layer deposition including Bright Nickel and Chrome plating processes."
  }
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-8 justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
              Empowering Global Sectors
            </h2>
            <p className="text-slate-400 text-lg">
              Our engineering versatility allows us to meet the intricate, compliance-heavy demands of the world's most critical industries.
            </p>
          </div>
          <div className="hidden md:block">
             <button className="px-6 py-2 rounded-full border border-slate-700 text-white hover:bg-slate-800 transition-colors text-sm font-medium">
               View All Sectors
             </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((ind, idx) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden glass-panel"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-50 group-hover:opacity-60" 
                style={{ backgroundImage: `url(${ind.image})` }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-xl font-display font-bold text-white mb-2">{ind.name}</h3>
                  <div className="h-0.5 w-12 bg-primary mb-4 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {ind.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
            <button className="px-6 py-2 rounded-full border border-slate-700 text-white hover:bg-slate-800 transition-colors text-sm font-medium w-full">
               View All Sectors
             </button>
        </div>
      </div>
    </section>
  );
}
