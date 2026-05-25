import React from 'react';
import { ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';
import sneakerBlue from '../assets/sneaker_blue.png';

interface HeroProps {
  onCtaClick: () => void;
  onDiscountClick: () => void;
}

export default function Hero({ onCtaClick, onDiscountClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-grid-pattern">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary-500/10 blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-500/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Column */}
          <div className="lg:col-span-7 text-left space-y-8">
            {/* Promo Tag */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glassmorphism text-xs font-semibold text-accent-400 tracking-wider uppercase border border-accent-500/20">
              <Zap className="h-3.5 w-3.5 text-accent-500 animate-bounce" />
              <span>Colección Exclusiva 2026 - Lote Limitado</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-white">
              Siente el Futuro en <br />
              <span className="bg-gradient-to-r from-accent-400 via-primary-400 to-accent-500 bg-clip-text text-transparent">
                Cada Pisada
              </span>
            </h1>

            {/* Persuasive Description */}
            <p className="text-dark-300 text-lg md:text-xl max-w-2xl leading-relaxed">
              Diseñados para los que no se detienen. Fusionamos ingeniería aeroespacial con estética urbana para crear los tenis más livianos, reactivos y cómodos que jamás hayas usado.
            </p>

            {/* Social Proof */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center space-x-1 bg-dark-900/40 p-2.5 rounded-xl border border-dark-800">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <span className="text-white font-bold pl-2">4.9/5</span>
                <span className="text-dark-400 text-sm pl-1">de 2,500+ atletas</span>
              </div>
              <div className="flex items-center space-x-2 text-dark-300">
                <ShieldCheck className="h-6 w-6 text-emerald-500" />
                <span className="text-sm font-semibold">Garantía de Satisfacción de 30 Días</span>
              </div>
            </div>

            {/* Direct Conversion CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onCtaClick}
                className="group flex items-center justify-center space-x-3 px-8 py-4.5 rounded-2xl bg-gradient-to-r from-accent-500 via-accent-600 to-accent-500 hover:from-accent-600 hover:to-accent-700 text-white font-display font-bold text-lg shadow-xl shadow-accent-500/20 hover:shadow-accent-500/35 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <span>Diseñar mis Tenis</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
              </button>
              
              <button
                onClick={onDiscountClick}
                className="flex items-center justify-center px-8 py-4.5 rounded-2xl bg-dark-900 hover:bg-dark-800 border border-dark-800 hover:border-primary-500/30 text-white font-display font-semibold text-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <span>Obtener 20% Descuento</span>
              </button>
            </div>
          </div>

          {/* Interactive Floating Sneaker Image Column */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Decorative background glow behind sneaker */}
            <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-tr from-primary-500 to-accent-500 opacity-20 blur-[60px] animate-pulse"></div>
            
            {/* Spinning Neon Ring */}
            <div className="absolute w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full border-2 border-dashed border-primary-500/20 animate-[spin_40s_linear_infinite] pointer-events-none"></div>
            <div className="absolute w-[240px] sm:w-[320px] h-[240px] sm:h-[320px] rounded-full border border-accent-500/10 animate-[spin_20s_linear_infinite] pointer-events-none"></div>

            {/* Main Floating Sneaker */}
            <div className="relative z-10 animate-float drop-shadow-[0_25px_40px_rgba(14,165,233,0.35)]">
              <img 
                src={sneakerBlue} 
                alt="Tenis NeoStride Pro Blue" 
                className="w-full max-w-[420px] sm:max-w-[480px] object-contain select-none"
              />
            </div>

            {/* Ambient Floating Product Spec Card */}
            <div className="absolute bottom-4 -left-4 sm:left-4 z-20 glassmorphism p-4 rounded-2xl shadow-2xl max-w-[200px] border border-primary-500/20 animate-bounce [animation-duration:8s]">
              <span className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Aero-Foam Tech</span>
              <p className="text-white font-display font-bold text-sm mt-0.5">+42% Retorno de Energía</p>
              <p className="text-dark-400 text-xs mt-1">Suela reactiva de fibra de carbono</p>
            </div>

            <div className="absolute top-4 -right-4 sm:right-4 z-20 glassmorphism p-4 rounded-2xl shadow-2xl max-w-[180px] border border-accent-500/20 animate-bounce [animation-duration:10s]">
              <span className="text-[10px] font-bold text-accent-400 uppercase tracking-widest">Peso Record</span>
              <p className="text-white font-display font-bold text-sm mt-0.5">Solo 190 Gramos</p>
              <p className="text-dark-400 text-xs mt-1">Como flotar en el aire</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
