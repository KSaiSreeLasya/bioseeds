
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#11231D] text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-2xl font-bold mb-6 tracking-tighter">BIOSEED<span className="text-emerald-500">.</span></h4>
            <p className="text-emerald-100/50 text-sm leading-relaxed max-w-xs">
              Reimagining human health through the lens of microbiome science. We build tools for systemic restoration.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-widest text-emerald-400 mb-6">Science</h5>
            <ul className="space-y-4 text-sm text-emerald-100/60">
              <li><a href="#" className="hover:text-white transition-colors">Methodology</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clinical Trials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Scientific Advisory Board</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-widest text-emerald-400 mb-6">Support</h5>
            <ul className="space-y-4 text-sm text-emerald-100/60">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Orders & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-widest text-emerald-400 mb-6">Connect</h5>
            <ul className="space-y-4 text-sm text-emerald-100/60">
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Journal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-emerald-900/50 flex flex-col md:flex-row justify-between items-center gap-6 text-emerald-100/30 text-xs">
          <p>© {new Date().getFullYear()} BioSeed Science Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <span>FDA STATEMENT: These statements have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
