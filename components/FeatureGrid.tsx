
import React from 'react';

const FeatureGrid: React.FC = () => {
  const features = [
    {
      title: "Digestive Health",
      description: "Clinically-validated strains that support regular bowel function, gut barrier integrity, and alleviate bloating.",
      icon: "🧬"
    },
    {
      title: "Heart Health",
      description: "Formulated to maintain healthy cholesterol levels and support vascular health through microbial production.",
      icon: "❤️"
    },
    {
      title: "Dermatological Health",
      description: "Supporting the gut-skin axis to promote clarity, hydration, and long-term skin resilience.",
      icon: "✨"
    },
    {
      title: "Immune Function",
      description: "Supporting the development of immune cells which are predominantly located in your gut lining.",
      icon: "🛡️"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div key={i} className="group cursor-default">
              <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-300">{f.icon}</div>
              <h3 className="text-xl font-bold text-[#11231D] mb-4 group-hover:text-emerald-700 transition-colors">{f.title}</h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
