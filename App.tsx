
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureGrid from './components/FeatureGrid';
import ProductShowcase from './components/ProductShowcase';
import HealthConcierge from './components/HealthConcierge';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-100">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        <section id="science" className="py-24 bg-[#11231D] text-white overflow-hidden">
          <div className="max-container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-emerald-400 font-medium tracking-widest uppercase text-sm mb-4 block">Our Standard</span>
                <h2 className="text-4xl md:text-5xl serif leading-tight mb-8">
                  The science of being human, <br />redefined.
                </h2>
                <p className="text-emerald-100/70 text-lg leading-relaxed mb-8">
                  We don't just make supplements. We develop precision-engineered solutions that support the foundational systems of human health. From your skin to your cardiovascular system, everything starts with the microbiome.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-800 flex items-center justify-center flex-shrink-0 text-emerald-300">✓</div>
                    <div>
                      <h4 className="font-semibold text-lg">24-Strain Formulation</h4>
                      <p className="text-emerald-100/60">Targeting systemic health beyond the gut.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-800 flex items-center justify-center flex-shrink-0 text-emerald-300">✓</div>
                    <div>
                      <h4 className="font-semibold text-lg">ViaCap® Delivery Technology</h4>
                      <p className="text-emerald-100/60">Ensuring 100% survival through stomach acid.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-4 bg-emerald-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <img 
                  src="https://picsum.photos/seed/micro/800/1000" 
                  alt="Microscopic view" 
                  className="rounded-2xl shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </section>

        <FeatureGrid />
        
        <section id="concierge" className="py-24 bg-[#fdfcf9]">
          <HealthConcierge />
        </section>

        <ProductShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default App;
