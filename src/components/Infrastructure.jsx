import React from 'react';
import { motion } from 'framer-motion';

export default function Infrastructure() {
  const images = [
    "https://www.pte-india.com/images/tools/tool2.png",
    "https://www.pte-india.com/images/Production/produc3.png",
    "https://www.pte-india.com/images/quality/testing.png",
    "https://www.pte-india.com/images/plating20.jpg"
  ];

  return (
    <section className="py-24 bg-slate-900 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            World-Class Infrastructure
          </h2>
          <p className="text-slate-400 text-lg">
            Spanning over 250,000 sq.ft across 4 locations, our facilities are equipped with the latest advancements in Industry 4.0 automation.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {images.map((img, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="aspect-[4/3] rounded-xl overflow-hidden glass-panel"
             >
                <div 
                  className="w-full h-full bg-cover bg-center mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 opacity-60 hover:opacity-100 hover:scale-110"
                  style={{ backgroundImage: `url(${img})` }}
                ></div>
             </motion.div>
          ))}
        </div>

        <div className="mt-24 w-full">
           <h3 className="text-center text-sm font-bold text-slate-500 uppercase tracking-widest mb-10">Our Customers</h3>
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              {['MARUTI SUZUKI', 'RENAULT NISSAN', 'RENAULT', 'GM', 'NISSAN', 'HONDA', 'KRISHNA', 'SIEMENS VDO', 'SONA KOYO', 'DELPHI'].map(brand => (
                 <div key={brand} className="text-xl md:text-2xl font-display font-black text-slate-400">{brand}</div>
              ))}
           </div>
        </div>

        <div className="mt-24 w-full border-t border-slate-800 pt-16">
           <h3 className="text-center text-sm font-bold text-slate-500 uppercase tracking-widest mb-10">Quality Certifications & Awards</h3>
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
              {[
                "https://www.pte-india.com/images/quality/cert1.png",
                "https://www.pte-india.com/images/quality/cert2.png",
                "https://www.pte-india.com/images/quality/cert3.png",
                "https://www.pte-india.com/images/quality/cert4.png"
              ].map((cert, idx) => (
                 <img key={idx} src={cert} alt="Quality Certification" className="h-20 lg:h-28 object-contain mix-blend-luminosity hover:mix-blend-normal opacity-80 hover:opacity-100 transition-all cursor-pointer" />
              ))}
           </div>
        </div>

      </div>
    </section>
  );
}
