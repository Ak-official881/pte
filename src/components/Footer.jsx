import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-white px-2 py-1 rounded w-16 h-10 flex items-center justify-center shadow-lg">
                <img src="/logo.png" alt="PTE Logo" className="w-full h-full object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span className="font-display font-bold text-white tracking-wide">PRECISION TECH</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Engineering the future of mass manufacturing with uncompromised precision and scalable infrastructure.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">About History</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">Leadership</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Capabilities</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">CNC Machining</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">Injection Molding</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">Die Casting</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">Electronic Assembly</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Legal & Certifications</h4>
            <ul className="space-y-4">
              <li><span className="text-slate-400 text-sm block">ISO 9001:2015 Certified</span></li>
              <li><span className="text-slate-400 text-sm block">IATF 16949 Compliant</span></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors block mt-4">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          
        </div>

        <div className="pt-8 border-t border-slate-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Precision Tech Enterprises India. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
