
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-[#fdfcf9]">
      <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block">
        <img 
          src="https://picsum.photos/seed/health/1200/1600" 
          alt="Health and vitality" 
          className="h-full w-full object-cover grayscale brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fdfcf9] via-transparent to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-[1px] w-12 bg-emerald-600"></span>
            <span className="text-emerald-700 font-semibold tracking-widest text-xs uppercase">Welcome to the New Micro-Ecology</span>
          </div>
          <h1 className="text-6xl md:text-8xl serif leading-[1.1] text-[#11231D] mb-8">
            The future of <br />
            <span className="italic">systemic health</span> <br />
            is internal.
          </h1>
          <p className="text-xl text-stone-600 mb-10 max-w-lg leading-relaxed">
            Science-backed daily synbiotics engineered to support whole-body health—from digestion and heart health to skin and immune function.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#11231D] text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-emerald-900 transition-all shadow-xl hover:shadow-2xl active:scale-95">
              Shop Daily Synbiotic
            </button>
            <button className="border border-stone-300 text-stone-800 px-10 py-5 rounded-full text-lg font-semibold hover:bg-stone-50 transition-all">
              Learn the Science
            </button>
          </div>
          
          <div className="mt-16 flex items-center gap-8 text-stone-400">
            <div className="flex flex-col">
              <span className="text-stone-900 font-bold text-2xl">24+</span>
              <span className="text-xs uppercase tracking-widest">Clinical Strains</span>
            </div>
            <div className="w-[1px] h-8 bg-stone-200"></div>
            <div className="flex flex-col">
              <span className="text-stone-900 font-bold text-2xl">100%</span>
              <span className="text-xs uppercase tracking-widest">Survival Rate</span>
            </div>
            <div className="w-[1px] h-8 bg-stone-200"></div>
            <div className="flex flex-col">
              <span className="text-stone-900 font-bold text-2xl">300+</span>
              <span className="text-xs uppercase tracking-widest">Peer Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
