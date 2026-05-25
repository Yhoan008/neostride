import React from 'react';
import { Zap, CreditCard, Shield, RefreshCw, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-dark-900 pt-16 pb-8 relative overflow-hidden">
      
      {/* 3 Key Store Assurances Grid at top of footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-dark-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-2xl bg-dark-900 border border-dark-800 text-accent-500">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-base">Despacho Exprés Gratis</h4>
              <p className="text-dark-400 text-xs mt-1 leading-relaxed">
                Empacamos tu pedido de inmediato. Envío express con entrega gratuita en 24-48 horas a cualquier parte del país.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-2xl bg-dark-900 border border-dark-800 text-primary-500">
              <RefreshCw className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-base">30 Días de Garantía</h4>
              <p className="text-dark-400 text-xs mt-1 leading-relaxed">
                Pruébalos sin preocupaciones. Si la talla no te queda bien o no cumplen tus expectativas, los cambiamos gratis.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-2xl bg-dark-900 border border-dark-800 text-emerald-400">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-base">Checkout 100% Protegido</h4>
              <p className="text-dark-400 text-xs mt-1 leading-relaxed">
                Procesamos tus pagos de forma segura encriptada con cifrado SSL bancario para que tu compra sea completamente segura.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-left">
          
          {/* Column 1: Brand and Bio */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-tr from-accent-500 to-primary-500 p-1.5 rounded-lg text-white">
                <Zap className="h-5 w-5" />
              </div>
              <span className="font-display font-extrabold text-xl tracking-wider text-white">
                NEO<span className="text-accent-500">STRIDE</span>
              </span>
            </div>
            <p className="text-dark-400 text-sm max-w-sm leading-relaxed">
              Redefiniendo los estándares del calzado deportivo. Diseñamos con pasión biomecánica, ingeniería de materiales avanzada y estética urbana premium.
            </p>
            {/* Payment badge icons mockups */}
            <div className="flex items-center space-x-3 text-dark-500">
              <span className="text-[10px] font-bold uppercase tracking-wider block">Pagos Seguros:</span>
              <div className="flex items-center space-x-2 bg-dark-900 py-1.5 px-3 rounded-lg border border-dark-800 text-[10px] font-mono text-dark-300 font-bold">
                <CreditCard className="h-3 w-3 text-dark-400 inline mr-1" />
                <span>VISA / MC / PAYPAL</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Explorar</h4>
            <ul className="space-y-3.5 text-sm">
              <li><a href="#hero" className="text-dark-400 hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#features" className="text-dark-400 hover:text-white transition-colors">Tecnología Sole</a></li>
              <li><a href="#customize" className="text-dark-400 hover:text-white transition-colors">Personalizar Calzado</a></li>
              <li><a href="#testimonials" className="text-dark-400 hover:text-white transition-colors">Comunidad Runner</a></li>
            </ul>
          </div>

          {/* Column 3: Newsletter input (capture leads too!) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Entérate de Lanzamientos</h4>
            <p className="text-dark-400 text-xs leading-relaxed">
              Únete a nuestra lista VIP y entérate antes que nadie de lanzamientos limitados de nuevos colorways y ofertas exclusivas de temporada.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('¡Gracias por unirte a NeoStride VIP! ⚡'); }} className="flex items-center">
              <input
                type="email"
                required
                placeholder="Tu email..."
                className="flex-grow bg-dark-900 border border-dark-800 rounded-l-xl px-4 py-3 text-xs outline-none text-white focus:border-accent-500/50"
              />
              <button
                type="submit"
                className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-3 rounded-r-xl border border-accent-500 hover:border-accent-600 transition-colors"
                aria-label="Suscribirse"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Column 4: Bottom copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-dark-900 text-center flex flex-col sm:flex-row items-center justify-between text-xs text-dark-500 font-semibold space-y-4 sm:space-y-0">
        <span>&copy; {new Date().getFullYear()} NeoStride Corp. Todos los derechos reservados.</span>
        <div className="flex items-center space-x-6">
          <span className="hover:underline cursor-pointer">Términos de Servicio</span>
          <span className="hover:underline cursor-pointer">Políticas de Privacidad</span>
          <span className="hover:underline cursor-pointer">Seguimiento de Envío</span>
        </div>
      </div>

    </footer>
  );
}
