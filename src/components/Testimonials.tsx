import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Carlos Mendoza',
      role: 'Atleta Amateur & Runner',
      comment: 'El retorno de energía de la suela Aero-Foam es increíble. Los compré para mis carreras de 10K y logré bajar mi récord personal por casi 2 minutos. Además, el colorway Volt Blue se ve espectacular y llama la atención en todos lados.',
      rating: 5,
      avatarInitials: 'CM',
      avatarBg: 'from-sky-500 to-indigo-600',
      tag: 'Compra Verificada ✓'
    },
    {
      name: 'Sofía Guerrero',
      role: 'Entrenadora de Fitness',
      comment: 'Sinceramente me sorprendió lo livianos que son. Se siente literalmente como flotar en el aire. El tejido Knit abraza mi pie con total comodidad y la transpirabilidad es fantástica, ya no tengo molestias en entrenamientos intensos.',
      rating: 5,
      avatarInitials: 'SG',
      avatarBg: 'from-rose-500 to-pink-600',
      tag: 'Compra Verificada ✓'
    },
    {
      name: 'Alejandro Vargas',
      role: 'Corredor Urbano',
      comment: 'Tenía dudas con respecto a la talla en línea, pero la guía de tallas es exacta. Soy talla 42 habitual, pedí 42 y me encajan a la perfección. El envío exprés gratuito llegó a mi casa en menos de 24 horas. Repetiré seguro.',
      rating: 5,
      avatarInitials: 'AV',
      avatarBg: 'from-emerald-400 to-teal-600',
      tag: 'Compra Verificada ✓'
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative bg-dark-950 border-t border-dark-900/60 bg-grid-pattern">
      <div className="absolute bottom-1/4 left-1/4 -translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-primary-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-sm font-bold text-accent-500 uppercase tracking-widest bg-accent-500/10 px-3.5 py-1.5 rounded-full border border-accent-500/20">
            Opiniones de la Comunidad
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white">
            Recomendados por Corredores
          </h2>
          <p className="text-dark-300 text-lg">
            Descubre por qué miles de atletas urbanos y profesionales confían en NeoStride para superar sus límites diariamente.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div 
              key={i} 
              className="glassmorphism p-8 rounded-3xl text-left border border-dark-800/40 hover:border-accent-500/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Header: Star Rating and Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(r.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4.5 w-4.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase bg-emerald-400/10 px-2 py-0.5 rounded-md flex items-center space-x-1">
                    <ShieldCheck className="h-3 w-3" />
                    <span>{r.tag}</span>
                  </span>
                </div>

                {/* Comment */}
                <p className="text-dark-200 text-sm leading-relaxed italic">
                  "{r.comment}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center space-x-4 mt-8 pt-6 border-t border-dark-800/60">
                <div className={`h-11 w-11 rounded-full bg-gradient-to-tr ${r.avatarBg} flex items-center justify-center font-display font-bold text-sm text-white shadow`}>
                  {r.avatarInitials}
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">
                    {r.name}
                  </h4>
                  <p className="text-dark-400 text-xs mt-0.5">
                    {r.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
