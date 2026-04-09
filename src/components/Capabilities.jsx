import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Wrench, Cpu, Zap, Box, Anchor } from 'lucide-react';

const capabilities = [
  {
    title: 'Product Design & Analysis',
    desc: 'Expertise across AutoCad, UniGraphics, SolidWorks, and Mouldflow. We specialize in kinematics and assembly mating analysis.',
    icon: Cpu
  },
  {
    title: 'Injection Molding',
    desc: 'Extensive production with 25+ advanced machines ranging from high-precision 10T units up to heavy-duty 750T clamping force.',
    icon: Box
  },
  {
    title: 'Tool Room & CNC',
    desc: '11 CNC Machining Centers (Makino, Hartford) up to 2m x 1.5m capacity, backed by 4 Wire Cut and 8 EDM machines.',
    icon: Wrench
  },
  {
    title: 'Sheet Metal & Wire Framing',
    desc: 'Equipped with 11 CNC Wire Bending machines and specialized Projection Welding units to handle massive volume production.',
    icon: Anchor
  },
  {
    title: 'Precision Machining',
    desc: 'Multi-axis CNC milling and turning for complex geometries. Capable of scaling up to 5-Tonne table load parameters.',
    icon: Settings
  },
  {
    title: 'Precision Electroplating',
    desc: 'Advanced multi-layer deposition including Chromic Acid etching, Pd-Sn catalysis, Semi-Bright/Bright Nickel, and Chrome.',
    icon: Zap
  }
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-24 bg-slate-900 overflow-hidden relative">
      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Core Capabilities
          </h2>
          <p className="text-slate-400 text-lg">
            Our comprehensive manufacturing infrastructure empowers us to handle everything from rapid prototyping to full-scale mass production.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 rounded-2xl glass-card hover:bg-slate-800 transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-700">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {cap.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {cap.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
