import React, { useState } from 'react';
import { ShoppingBag, X, Check, Landmark, Truck, AlertTriangle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCustomizer from './components/ProductCustomizer';
import Features from './components/Features';
import DiscountSection from './components/DiscountSection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

// Let's import the sneaker images inside App too in case we want to show it in the checkout drawer
import sneakerBlue from './assets/sneaker_blue.png';

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  
  // Checkout form details
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    // Automatically open the checkout drawer for high-conversion friction reduction!
    setTimeout(() => {
      setIsCartOpen(true);
    }, 400);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      alert('Por favor completa todos los campos del envío.');
      return;
    }
    // Simulate purchase
    setCheckoutComplete(true);
    setCartCount(0);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
    // Reset checkout form state shortly after transition
    setTimeout(() => {
      setCheckoutComplete(false);
      setName('');
      setPhone('');
      setAddress('');
    }, 300);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-dark-950 text-dark-100 min-h-screen relative font-sans selection:bg-accent-500 selection:text-white">
      
      {/* 1. Global Floating Promotional Banner */}
      <div className="bg-gradient-to-r from-accent-500 via-primary-500 to-accent-600 text-white text-center py-2.5 px-4 font-display font-bold text-xs sm:text-sm tracking-wide z-50 relative flex items-center justify-center space-x-2 shadow-lg">
        <span className="bg-white/20 text-white px-2 py-0.5 rounded text-[10px] uppercase font-black tracking-widest animate-pulse">Oferta</span>
        <span>🔥 Envío express gratuito + 20% de descuento usando el código en la web hoy.</span>
      </div>

      {/* 2. Main Navigation Bar */}
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      {/* 3. Hero Header Section */}
      <Hero 
        onCtaClick={() => scrollToSection('customize')} 
        onDiscountClick={() => scrollToSection('discount')} 
      />

      {/* 4. Core Grid Features Technology */}
      <Features />

      {/* 5. Interactive Product Configurator */}
      <ProductCustomizer onAddToCart={handleAddToCart} />

      {/* 6. Lead Capture Discount Urgent Countdown */}
      <DiscountSection />

      {/* 7. Social Proof Testimonials */}
      <Testimonials />

      {/* 8. Collapsible FAQ Accordion */}
      <FAQ />

      {/* 9. Complete Professional Footer */}
      <Footer />

      {/* 10. INTERACTIVE CHECKOUT DRAWER (High-Conversion Hook) */}
      <div className={`fixed inset-0 z-50 overflow-hidden transition-all duration-500 ${
        isCartOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}>
        {/* Backdrop overlay */}
        <div 
          onClick={handleCloseCart}
          className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm transition-opacity duration-500"
        />

        {/* Sliding Panel Container */}
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <div className={`w-screen max-w-md transform transition-all duration-500 bg-dark-900 border-l border-dark-800 shadow-2xl relative flex flex-col ${
            isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-dark-800 flex items-center justify-between bg-dark-950">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="h-5 w-5 text-accent-500" />
                <h3 className="font-display font-extrabold text-xl text-white">Tu Carrito NeoStride</h3>
              </div>
              <button 
                onClick={handleCloseCart}
                className="p-1.5 rounded-lg bg-dark-900 border border-dark-800 text-dark-400 hover:text-white hover:border-dark-700 transition-colors"
                aria-label="Cerrar carrito"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-grow overflow-y-auto p-6 space-y-8">
              {!checkoutComplete ? (
                <>
                  {/* Cart Item Detail */}
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-dark-400 uppercase tracking-widest block">Artículos Seleccionados:</span>
                    
                    <div className="flex items-center space-x-4 bg-dark-950/60 p-4 rounded-2xl border border-dark-800">
                      {/* Thumbnail */}
                      <div className="h-20 w-20 bg-dark-900 rounded-xl border border-dark-800 flex items-center justify-center relative overflow-hidden flex-shrink-0">
                        <img 
                          src={sneakerBlue} 
                          alt="Tenis Preview" 
                          className="w-16 h-auto object-contain transform -rotate-12 drop-shadow-md"
                        />
                      </div>
                      
                      {/* Product Meta */}
                      <div className="flex-grow text-left">
                        <h4 className="font-display font-bold text-white text-sm">NEOSTRIDE ULTRA X</h4>
                        <p className="text-dark-400 text-xs mt-1">Color: Volt Blue | Talla EUR: 42 (Muestra)</p>
                        
                        <div className="flex items-baseline space-x-2 mt-2">
                          <span className="text-accent-400 font-bold text-sm">$149.00 USD</span>
                          <span className="text-dark-400 text-[10px] line-through">$189.00 USD</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Summary */}
                  <div className="space-y-3.5 border-t border-dark-800/80 pt-6">
                    <div className="flex justify-between text-sm text-dark-300">
                      <span>Subtotal Calzado</span>
                      <span className="text-white font-medium">$189.00 USD</span>
                    </div>
                    <div className="flex justify-between text-sm text-emerald-400">
                      <span>Descuento Especial (20%)</span>
                      <span>-$40.00 USD</span>
                    </div>
                    <div className="flex justify-between text-sm text-dark-300">
                      <span>Costo de Envío Express</span>
                      <span className="text-emerald-400 font-bold uppercase text-xs">GRATIS</span>
                    </div>
                    <div className="flex justify-between text-base text-white font-bold border-t border-dark-800/80 pt-4">
                      <span className="font-display">Total Estimado</span>
                      <span className="text-accent-500 font-display text-lg">$149.00 USD</span>
                    </div>
                  </div>

                  {/* Checkout Lead Capture Form (Frictionless Conversion Hook) */}
                  <form onSubmit={handleCheckoutSubmit} className="space-y-4 pt-4 border-t border-dark-800/80 text-left">
                    <span className="text-xs font-bold text-dark-400 uppercase tracking-widest block">
                      ⚡ Envío Express Contra Entrega (Completa en 30s):
                    </span>
                    
                    <div className="space-y-3.5">
                      <div>
                        <label className="text-[11px] font-bold text-dark-300 uppercase tracking-wider block mb-1">Nombre Completo:</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={e => setName(e.target.value)}
                          placeholder="Ej: Carlos Mendoza"
                          className="w-full px-3.5 py-3 rounded-xl bg-dark-950 border border-dark-800 text-white placeholder-dark-500 text-xs outline-none focus:border-accent-500 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-dark-300 uppercase tracking-wider block mb-1">Teléfono de Contacto:</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                          placeholder="Ej: +34 600 000 000"
                          className="w-full px-3.5 py-3 rounded-xl bg-dark-950 border border-dark-800 text-white placeholder-dark-500 text-xs outline-none focus:border-accent-500 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-dark-300 uppercase tracking-wider block mb-1">Dirección Completa de Despacho:</label>
                        <input
                          type="text"
                          required
                          value={address}
                          onChange={e => setAddress(e.target.value)}
                          placeholder="Calle, Número, Piso, Ciudad"
                          className="w-full px-3.5 py-3 rounded-xl bg-dark-950 border border-dark-800 text-white placeholder-dark-500 text-xs outline-none focus:border-accent-500 transition-colors"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-display font-black text-sm tracking-wider uppercase shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30 hover:-translate-y-0.5 transition-all duration-300 mt-4 cursor-pointer"
                    >
                      Confirmar Pedido - Contra Entrega
                    </button>
                    
                    <div className="flex items-center justify-center space-x-2 text-[10px] text-dark-400 font-semibold pt-1">
                      <Landmark className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Pagas en efectivo al recibir tu paquete.</span>
                    </div>
                  </form>
                </>
              ) : (
                /* Success checkout state */
                <div className="py-12 text-center space-y-6 flex flex-col items-center justify-center h-full">
                  <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10 animate-bounce">
                    <Check className="h-8 w-8" />
                  </div>
                  
                  <div className="space-y-2.5">
                    <h4 className="font-display font-black text-2xl text-white">¡Pedido Confirmado! 🎉</h4>
                    <p className="text-dark-300 text-sm max-w-sm mx-auto leading-relaxed">
                      Muchas gracias por confiar en nosotros, <strong className="text-white">{name}</strong>. Hemos registrado tu pedido de calzado NeoStride.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-dark-950 border border-dark-800 text-left w-full space-y-3.5 text-xs text-dark-300">
                    <div className="flex justify-between border-b border-dark-900 pb-2">
                      <span className="font-bold text-dark-400 uppercase tracking-widest">Código Pedido:</span>
                      <strong className="text-white font-mono">#NS-2026-8941</strong>
                    </div>
                    <div>
                      <span className="font-bold text-dark-400 uppercase tracking-widest block mb-1">Destinatario:</span>
                      <span className="text-white font-medium">{name}</span>
                    </div>
                    <div>
                      <span className="font-bold text-dark-400 uppercase tracking-widest block mb-1">Dirección:</span>
                      <span className="text-white font-medium">{address}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 pt-2 border-t border-dark-900 text-emerald-400 font-bold">
                      <Truck className="h-4 w-4" />
                      <span>Envío Express Gratuito en Camino</span>
                    </div>
                  </div>

                  <p className="text-dark-400 text-[11px]">
                    Un asesor se pondrá en contacto contigo al número <strong>{phone}</strong> vía llamada o WhatsApp para re-confirmar el despacho antes de enviar.
                  </p>

                  <button
                    onClick={handleCloseCart}
                    className="w-full py-3.5 rounded-xl bg-dark-950 hover:bg-dark-900 border border-dark-800 hover:border-dark-700 text-white font-display font-bold text-sm tracking-wide transition-all"
                  >
                    Seguir Navegando
                  </button>
                </div>
              )}
            </div>

            {/* Sticky Urgent Alert at Drawer Footer */}
            {!checkoutComplete && (
              <div className="p-4 bg-accent-500/10 border-t border-accent-500/20 text-xs flex items-center space-x-2 text-accent-400 justify-center">
                <AlertTriangle className="h-4 w-4 animate-pulse flex-shrink-0" />
                <span className="font-semibold">Inventario asegurado durante 10 minutos por alta demanda.</span>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
