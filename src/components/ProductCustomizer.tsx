import React, { useState } from 'react';
import { ShieldCheck, Truck, RotateCcw, Sparkles } from 'lucide-react';
import sneakerBlue from '../assets/sneaker_blue.png';
import sneakerPink from '../assets/sneaker_pink.png';
import sneakerGreen from '../assets/sneaker_green.png';

interface ProductCustomizerProps {
  onAddToCart: () => void;
}

type ColorOption = 'blue' | 'pink' | 'green';

export default function ProductCustomizer({ onAddToCart }: ProductCustomizerProps) {
  const [selectedColor, setSelectedColor] = useState<ColorOption>('blue');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const colors = [
    { id: 'blue' as ColorOption, name: 'Volt Blue', class: 'bg-sky-500 ring-sky-500/50', img: sneakerBlue, glow: 'drop-shadow-[0_20px_35px_rgba(14,165,233,0.3)]' },
    { id: 'pink' as ColorOption, name: 'Neon Rose', class: 'bg-rose-500 ring-rose-500/50', img: sneakerPink, glow: 'drop-shadow-[0_20px_35px_rgba(244,63,94,0.3)]' },
    { id: 'green' as ColorOption, name: 'Volt Green', class: 'bg-emerald-400 ring-emerald-400/50', img: sneakerGreen, glow: 'drop-shadow-[0_20px_35px_rgba(52,211,153,0.3)]' },
  ];

  const sizes = [37, 38, 39, 40, 41, 42, 43, 44];

  const activeColorData = colors.find(c => c.id === selectedColor) || colors[0];

  const handleAddToCartClick = () => {
    if (!selectedSize) {
      alert('Por favor selecciona tu talla antes de agregar al carrito.');
      return;
    }
    setIsAdding(true);
    onAddToCart();
    setTimeout(() => {
      setIsAdding(false);
    }, 1500);
  };

  // Stock indicator helper based on size selected
  const getStockWarning = (size: number) => {
    if (size === 42 || size === 40) return '🔥 ¡Solo quedan 2 pares disponibles en esta talla!';
    if (size === 44 || size === 39) return '⚡ ¡Existencias bajas! 4 unidades en inventario.';
    return '✓ Talla disponible para despacho inmediato.';
  };

  return (
    <section id="customize" className="py-24 relative bg-dark-950 border-t border-dark-900/60">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-500/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-accent-500 uppercase tracking-widest bg-accent-500/10 px-3.5 py-1.5 rounded-full border border-accent-500/20">
            Laboratorio de Diseño
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white">
            Personaliza tu Rendimiento
          </h2>
          <p className="text-dark-300 text-lg">
            Elige tu colorway preferido, selecciona tu talla y siente el calzado deportivo que está revolucionando el mercado.
          </p>
        </div>

        {/* Customizer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Live Image Preview */}
          <div className="lg:col-span-6 flex flex-col justify-center items-center p-6 bg-dark-900/30 border border-dark-800/40 rounded-3xl relative overflow-hidden group">
            {/* Visual background lights */}
            <div className="absolute inset-0 bg-gradient-to-b from-dark-900/0 via-dark-900/50 to-dark-900 pointer-events-none"></div>
            <div className="absolute top-4 left-4 inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-dark-900 border border-dark-800 text-xs font-semibold text-dark-300">
              <Sparkles className="h-3.5 w-3.5 text-primary-400" />
              <span>Vista Interactiva</span>
            </div>

            {/* Main Interactive Image */}
            <div className={`relative z-10 w-full max-w-[450px] aspect-square flex items-center justify-center transition-all duration-500 ${activeColorData.glow}`}>
              <img 
                src={activeColorData.img} 
                alt={`NeoStride Pro ${activeColorData.name}`} 
                className="w-full h-auto object-contain select-none transform hover:scale-105 hover:rotate-2 transition-transform duration-500"
              />
            </div>

            {/* Spec Quick Badges */}
            <div className="relative z-10 grid grid-cols-3 gap-4 w-full mt-4 border-t border-dark-800/60 pt-6 text-center">
              <div>
                <span className="text-dark-400 text-[10px] uppercase tracking-wider block">Suela</span>
                <span className="text-white text-xs font-bold font-display mt-0.5">Carbon-Nano</span>
              </div>
              <div className="border-x border-dark-800/60">
                <span className="text-dark-400 text-[10px] uppercase tracking-wider block">Ajuste</span>
                <span className="text-white text-xs font-bold font-display mt-0.5">Knit elástico 3D</span>
              </div>
              <div>
                <span className="text-dark-400 text-[10px] uppercase tracking-wider block">Amortiguación</span>
                <span className="text-white text-xs font-bold font-display mt-0.5">Air-Gel 2.0</span>
              </div>
            </div>
          </div>

          {/* Right Side: Options & Conversion Panel */}
          <div className="lg:col-span-6 text-left space-y-8">
            
            {/* Header info */}
            <div className="space-y-3 border-b border-dark-800/60 pb-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                  NEOSTRIDE ULTRA X
                </h3>
                <span className="px-3.5 py-1 rounded-full bg-accent-500/10 border border-accent-500/30 text-accent-400 font-bold text-xs">
                  AHORRA $40 USD
                </span>
              </div>
              
              {/* Pricing section */}
              <div className="flex items-baseline space-x-4">
                <span className="font-display font-black text-4xl text-accent-500">
                  $149.00 USD
                </span>
                <span className="font-display text-lg text-dark-400 line-through">
                  $189.00 USD
                </span>
                <span className="text-emerald-400 text-xs font-semibold bg-emerald-400/10 px-2 py-0.5 rounded-md">
                  ¡Envío Gratis Incluido!
                </span>
              </div>
            </div>

            {/* 1. Color Selection */}
            <div className="space-y-3.5">
              <span className="text-xs font-bold uppercase tracking-widest text-dark-300 block">
                1. Selecciona el Colorway: <span className="text-white font-medium pl-1">{activeColorData.name}</span>
              </span>
              <div className="flex items-center space-x-4">
                {colors.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedColor(c.id)}
                    className={`h-11 w-11 rounded-full flex items-center justify-center transition-all duration-300 ring-offset-2 ring-offset-dark-950 ${
                      selectedColor === c.id 
                        ? 'ring-2 scale-110 shadow-lg' 
                        : 'opacity-70 hover:opacity-100 hover:scale-105'
                    } ${c.class}`}
                    aria-label={`Color ${c.name}`}
                  />
                ))}
              </div>
            </div>

            {/* 2. Size Selection */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-widest text-dark-300">
                  2. Selecciona tu Talla (EUR):
                </span>
                <span className="text-xs text-primary-400 hover:underline cursor-pointer">
                  Guía de Tallas
                </span>
              </div>
              
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3.5 rounded-xl font-display font-bold text-sm transition-all duration-300 border ${
                      selectedSize === size
                        ? 'bg-primary-500 border-primary-500 text-white shadow-lg shadow-primary-500/20 scale-105'
                        : 'bg-dark-900 border-dark-800 hover:border-dark-700 text-dark-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {/* Dynamic inventory warnings to trigger urgency (conversion booster) */}
              {selectedSize && (
                <div className={`text-xs font-medium py-2 px-3 rounded-lg flex items-center transition-all duration-300 ${
                  selectedSize === 42 || selectedSize === 40 
                    ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                    : selectedSize === 44 || selectedSize === 39 
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}>
                  {getStockWarning(selectedSize)}
                </div>
              )}
            </div>

            {/* Add to Cart button */}
            <div className="space-y-4 pt-4">
              <button
                onClick={handleAddToCartClick}
                disabled={isAdding}
                className={`w-full py-4.5 rounded-2xl font-display font-black text-lg text-white shadow-xl flex items-center justify-center space-x-3 transition-all duration-300 ${
                  isAdding 
                    ? 'bg-emerald-500 shadow-emerald-500/20' 
                    : 'bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 shadow-accent-500/25 hover:-translate-y-0.5'
                }`}
              >
                <span>
                  {isAdding ? '✓ ¡Añadido al Carrito! ⚡' : 'Añadir al Carrito'}
                </span>
              </button>

              {/* Micro benefits trust section */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-dark-400 text-xs font-semibold text-center pt-2">
                <div className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-dark-900/40 border border-dark-900">
                  <Truck className="h-4 w-4 text-accent-500" />
                  <span>Envío Gratis 24/48h</span>
                </div>
                <div className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-dark-900/40 border border-dark-900">
                  <RotateCcw className="h-4 w-4 text-primary-500" />
                  <span>Devolución Sin Preguntas</span>
                </div>
                <div className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-dark-900/40 border border-dark-900">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>Pago Seguro Encriptado</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
