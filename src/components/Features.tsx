import React from 'react';
import { Activity, Wind, Layers, Feather, Compass, Heart } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Activity className="h-6 w-6 text-accent-500" />,
      title: 'Suela Reactiva Aero-Foam',
      desc: 'Amortiguación inteligente de última generación que absorbe el impacto inicial y lo transforma en fuerza de empuje reactiva para tu siguiente paso.',
    },
    {
      icon: <Wind className="h-6 w-6 text-primary-400" />,
      title: 'Ajuste Adaptativo Knit 3D',
      desc: 'El tejido de hilo elástico de una sola pieza envuelve tu pie como una segunda piel, garantizando transpirabilidad de 360 grados y un soporte perfecto.',
    },
    {
      icon: <Layers className="h-6 w-6 text-accent-400" />,
      title: 'Placa de Propulsión de Carbono',
      desc: 'Inserto interno de fibra de carbono ultra-flexible que estabiliza la pisada, reduce la fatiga muscular y maximiza la eficiencia energética al despegar.',
    },
    {
      icon: <Feather className="h-6 w-6 text-emerald-400" />,
      title: 'Ultra-Livianos (190g)',
      desc: 'Cada miligramo innecesario ha sido rigurosamente eliminado del chasis. Experimenta la libertad total y muévete a velocidades sin precedentes.',
    },
    {
      icon: <Compass className="h-6 w-6 text-primary-500" />,
      title: 'Tracción Omnidireccional',
      desc: 'Dibujo de suela tridimensional de alta adherencia optimizado para agarre instantáneo tanto en asfalto húmedo como en terrenos lisos de gimnasio.',
    },
    {
      icon: <Heart className="h-6 w-6 text-rose-500" />,
      title: 'Materiales Eco-Sostenibles',
      desc: 'Orgullosamente construidos con un 65% de fibras recicladas de alta resistencia certificadas, uniendo el rendimiento extremo con el cuidado del planeta.',
    },
  ];

  return (
    <section id="features" className="py-24 relative bg-dark-950 border-t border-dark-900/60 bg-grid-pattern">
      <div className="absolute top-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent-500/5 blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-sm font-bold text-primary-500 uppercase tracking-widest bg-primary-500/10 px-3.5 py-1.5 rounded-full border border-primary-500/20">
            Ingeniería & Tecnología
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white">
            Diseñados para Romper Récords
          </h2>
          <p className="text-dark-300 text-lg">
            No vendemos calzado convencional. Cada parte de NeoStride ha sido testeada y optimizada en laboratorios biomecánicos para entregarte velocidad y comodidad absoluta.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="glassmorphism p-8 rounded-3xl text-left border border-dark-800/40 hover:border-primary-500/20 transition-all duration-300 group hover:-translate-y-1"
            >
              {/* Icon Container */}
              <div className="h-12 w-12 rounded-2xl bg-dark-950 flex items-center justify-center border border-dark-800 group-hover:border-primary-500/20 group-hover:bg-dark-900 transition-all duration-300 mb-6 shadow-inner">
                {f.icon}
              </div>

              {/* Text */}
              <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-primary-400 transition-colors">
                {f.title}
              </h3>
              <p className="text-dark-300 text-sm leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
