import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const milestones = [
  { date: "Feb '86", event: "Company started" },
  { date: "July '87", event: "Start of Tool Room" },
  { date: "June '91", event: "Design of Moulds & Dies on CAD" },
  { date: "May '93", event: "Started production at Gurgaon unit" },
  { date: "Aug '95", event: "Micro processor Controlled Moulding M/C's" },
  { date: "Dec '96", event: "ISO 9002 Certification" },
  { date: "Jan '00", event: "Computer Controlled Injection Molding M/cs'" },
  { date: "May '01", event: "Bakelite Injection Molding" },
  { date: "March '05", event: "Use Of Hot Runners The Mould." },
  { date: "Apr '05", event: "Gas Assisted Moulding" },
  { date: "June '05", event: "CNC CMM (800 x 600 x 600) with Reverse Engg. Software" },
  { date: "May '06", event: "ERP System" },
  { date: "Jan '07", event: "All Electric - CNC Injection Molding Machines introduced" },
  { date: "Apr '08", event: "TS-16949 : 2002" },
  { date: "July '10", event: "Conveyorized paintshop Sohna" },
  { date: "March '11", event: "Started Business with Honda" },
  { date: "April '11", event: "New plant Manesar" },
  { date: "June '11", event: "Technical JV with Gold Ind Co Ltd, Korea for Chrome Plating" },
  { date: "October '11", event: "Chrome Plating Plant Sohna" }
];

export default function Timeline() {
  const [cols, setCols] = useState(4);

  useEffect(() => {
    const updateCols = () => {
      if (window.innerWidth < 768) setCols(1);
      else if (window.innerWidth < 1024) setCols(3);
      else setCols(4);
    };
    updateCols();
    window.addEventListener('resize', updateCols);
    return () => window.removeEventListener('resize', updateCols);
  }, []);

  const chunks = [];
  for(let i = 0; i < milestones.length; i += cols) {
    chunks.push(milestones.slice(i, i + cols));
  }

  return (
    <section id="timeline" className="py-24 bg-slate-950/50 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Company Timeline
          </h2>
          <p className="text-slate-400 text-lg">
            A continuous journey of innovation, capacity expansion, and technical alliances.
          </p>
        </div>

        <div className="relative w-full pt-10">
          {chunks.map((row, rIdx) => {
            const isReverse = rIdx % 2 !== 0;
            return (
              <div key={rIdx} className={`flex w-full relative mb-16 ${isReverse ? 'flex-row-reverse' : 'flex-row'} ${cols === 1 ? 'flex-col gap-16' : ''}`}>
                 
                 {row.map((item, cIdx) => {
                    const isLastInRow = cIdx === row.length - 1;
                    const isLastOverall = rIdx === chunks.length - 1 && isLastInRow;

                    return (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: cIdx * 0.1 }}
                        key={item.date} 
                        className={`px-2 relative flex flex-col items-center group`}
                        style={{ width: cols === 1 ? '100%' : `${100 / cols}%` }}
                      >
                         {/* Horizontal Line Segment */}
                         {cols > 1 && (
                            <div className={`absolute top-4 h-px bg-slate-800 z-0 ${
                               cIdx === 0 && !isReverse ? 'left-1/2 right-0' :
                               cIdx === 0 && isReverse ? 'left-0 right-1/2' :
                               isLastInRow && !isReverse ? 'left-0 right-1/2' :
                               isLastInRow && isReverse ? 'left-1/2 right-0' :
                               'left-0 right-0'
                            }`} />
                         )}

                         {/* Vertical Turn Line (Drops to next row) */}
                         {isLastInRow && !isLastOverall && (
                            <div 
                               className="absolute top-4 left-1/2 w-px bg-slate-800 z-0"
                               style={{ height: cols === 1 ? 'calc(100% + 4rem)' : 'calc(100% + 4rem)' }}
                            />
                         )}
                         
                         {/* Dot */}
                         <div className="relative z-10 w-8 h-8 rounded-full bg-slate-950 border border-slate-600 flex items-center justify-center group-hover:border-primary group-hover:scale-125 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-500 group-hover:bg-primary transition-colors" />
                         </div>
                         
                         <div className="mt-8 mx-auto text-center w-full max-w-[200px]">
                           <div className="text-sm font-display font-bold text-primary mb-3 inline-block px-4 py-1 border border-primary/20 rounded-full bg-slate-900/50 leading-none shadow-lg">
                             {item.date}
                           </div>
                           <div className="p-4 glass-card bg-slate-900/30 rounded-xl hover:bg-slate-800/50 transition-colors border border-white/5 group-hover:border-primary/20">
                              <p className="text-slate-300 text-xs leading-relaxed font-medium">{item.event}</p>
                           </div>
                         </div>
                      </motion.div>
                    )
                 })}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
