import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Box, Cog, CheckCircle, Truck } from 'lucide-react';

const steps = [
  { id: '01', title: 'Design & Engineering', desc: 'CAD/CAM modeling and feasibility analysis.', icon: PenTool },
  { id: '02', title: 'Prototyping', desc: 'Rapid 3D printing and test-batch manufacturing.', icon: Box },
  { id: '03', title: 'Tooling & Production', desc: 'Mold creation and high-volume mass production.', icon: Cog },
  { id: '04', title: 'Quality Assurance', desc: 'CMM inspection and endurance testing.', icon: CheckCircle },
  { id: '05', title: 'Global Delivery', desc: 'Logistics and supply chain management.', icon: Truck },
];

export default function Process() {
  return (
    <section id="process" className="py-24 relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0 opacity-20">
         <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent hidden lg:block"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            The PTE Pipeline
          </h2>
          <p className="text-slate-400 text-lg">
            A seamless transition from blueprint to worldwide distribution. Our streamlined process mitigates risk and accelerates time-to-market.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[45px] left-[5%] right-[5%] h-0.5 bg-slate-800 -z-10"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-24 h-24 rounded-2xl bg-slate-900 border-2 border-slate-700 flex items-center justify-center mb-6 group-hover:border-primary transition-colors relative z-10 shadow-xl shadow-black/50 group-hover:shadow-primary/20">
                    <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-800 border border-slate-600 text-xs font-bold flex items-center justify-center text-slate-300">
                      {step.id}
                    </span>
                    <Icon className="w-10 h-10 text-slate-400 group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-sm text-slate-400">{step.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
