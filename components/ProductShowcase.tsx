
import React from 'react';

const ProductShowcase: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-6 block">Direct-to-Human</span>
            <h2 className="text-5xl md:text-6xl serif text-[#11231D] mb-8">DS-01® Daily Synbiotic</h2>
            <p className="text-xl text-stone-600 mb-10 leading-relaxed">
              24 broad-spectrum probiotic strains and non-fermenting prebiotics. Refillable, sustainable, and purely scientific.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center justify-between p-4 rounded-xl border-2 border-[#11231D] bg-stone-50">
                <div>
                  <span className="font-bold text-[#11231D]">Subscription Plan</span>
                  <p className="text-xs text-stone-500 italic">Save 15% + Free Shipping</p>
                </div>
                <span className="text-xl font-bold">$49.99<span className="text-sm font-normal">/mo</span></span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl border border-stone-200 hover:border-stone-400 transition-all cursor-pointer">
                <span className="font-medium text-stone-700">One-time Purchase</span>
                <span className="text-xl font-bold">$59.99</span>
              </div>
            </div>

            <button className="w-full bg-[#11231D] text-white py-5 rounded-full text-xl font-bold hover:bg-emerald-900 transition-all shadow-lg active:scale-95">
              Add to Cart
            </button>
            <p className="text-center mt-6 text-stone-400 text-sm">30-day risk-free trial. Pause or cancel anytime.</p>
          </div>
          
          <div className="lg:w-1/2 bg-[#11231D] relative overflow-hidden flex items-center justify-center p-12">
             <div className="absolute inset-0 opacity-20">
                <img 
                  src="https://picsum.photos/seed/capsule/1200/1200" 
                  alt="Product background" 
                  className="w-full h-full object-cover grayscale"
                />
             </div>
             <div className="relative z-10 text-center text-white">
                <div className="w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                <img 
                  src="https://picsum.photos/seed/bottle/600/800" 
                  alt="BioSeed Bottle" 
                  className="max-h-[500px] w-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] relative z-20"
                />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
