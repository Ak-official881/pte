import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Graphic elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-slate-950 z-10 opacity-80" />
        {/* Placeholder for an industrial image/video background. Using a gradient as fallback */}
        <div className="absolute inset-0 bg-gradient-radial from-slate-800 to-slate-950" />
        
        {/* Abstract glowing elements to give the 'metallic/tech' feel */}
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-slate-700/30 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50 w-fit backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">Tier-1 Engineering Quality</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1]">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-500">Precision.</span><br />
              Delivering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Excellence.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-lg font-light leading-relaxed">
              We are a premier manufacturing partner, delivering world-class precision tooling and mass production solutions for global industries.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a href="#capabilities" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary hover:bg-primary-dark text-white font-medium transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                Explore Capabilities
                <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-slate-800 border border-slate-700 text-white font-medium hover:bg-slate-700 transition-all">
                Partner With Us
              </a>
            </div>
          </motion.div>

          {/* Visual Showcase (3D mock or image placeholder) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="aspect-[4/3] relative rounded-2xl overflow-hidden glass-panel flex items-center justify-center rotate-3 hover:rotate-0 transition-transform duration-500">
               {/* Stand-in for actual mechanical part / gear image */}
               <div 
                 className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-40 hover:opacity-80 transition-opacity duration-700"
                 style={{ backgroundImage: "url('/modern_hero_cnc.png')" }}
               ></div>
               <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 to-transparent"></div>
               

            </div>
            
            {/* Floating stat card */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -bottom-8 -left-8 p-6 rounded-xl glass-card w-48"
            >
              <div className="text-3xl font-display font-bold text-white mb-1">10M+</div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Components Delivered</div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
