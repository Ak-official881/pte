import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Initiate a Project
          </h2>
          <p className="text-slate-400 text-lg">
            Ready to scale your production? Our engineering consultants are standing by to review your CAD files and project requirements.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="p-8 md:p-10 rounded-2xl glass-card shadow-2xl border border-white/5">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-10 text-center">Corporate Headquarters</h3>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 p-4 rounded-xl hover:bg-slate-800/30 transition-colors">
                <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-medium mb-1">PTE Industrial Park</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Phase II, Engineering Zone,<br/>Tech Corridor, India - 400010</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-4 rounded-xl hover:bg-slate-800/30 transition-colors">
                <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-medium mb-1">Direct Line</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">+91 (800) 555-0199<br/>Mon-Fri, 9am - 6pm IST</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-4 rounded-xl hover:bg-slate-800/30 transition-colors">
                <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-medium mb-1">Engineering Support</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">rfq@pte-india.com<br/>support@pte-india.com</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
