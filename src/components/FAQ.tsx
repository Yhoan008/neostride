import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: '¿Cuánto tiempo tarda en llegar mi pedido?',
      a: 'Nuestros envíos son 100% gratuitos y express. El tiempo estimado de entrega es de 24 a 48 horas hábiles. Tan pronto como tu paquete salga de nuestro almacén logístico, te enviaremos un correo electrónico automático con el código de seguimiento de la transportadora para monitorear el despacho en tiempo real.',
    },
    {
      q: '¿Qué pasa si la talla que elegí no me queda bien? ¿Tengo cambios?',
      a: '¡Absolutamente! Ofrecemos cambios de talla 100% gratuitos y políticas de devolución fáciles durante los primeros 30 días desde la entrega. Si no te quedan a la perfección, simplemente ponte en contacto con nuestro equipo y gestionaremos la recogida en tu domicilio sin ningún costo adicional para ti.',
    },
    {
      q: '¿Cómo puedo saber cuál es mi talla correcta?',
      a: 'Nuestra horma de calzado es estándar. Te sugerimos ordenar la misma talla (EUR) que utilizas habitualmente en tus zapatillas deportivas. Si estás entre dos números o tienes el pie un poco ancho, te aconsejamos seleccionar una talla más para garantizar el máximo confort del chasis elástico.',
    },
    {
      q: '¿Cuáles son los métodos de pago aceptados y es seguro comprar?',
      a: 'Nuestra pasarela de pago cuenta con cifrado SSL de grado militar para proteger tus datos. Aceptamos todas las tarjetas de crédito y débito principales (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay y opciones seguras de pago a plazos mensuales sin intereses.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative bg-dark-950 border-t border-dark-900/60">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-500/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-primary-500 uppercase tracking-widest bg-primary-500/10 px-3.5 py-1.5 rounded-full border border-primary-500/20">
            Soporte & Ayuda
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white">
            Preguntas Frecuentes
          </h2>
          <p className="text-dark-300 text-lg">
            ¿Tienes alguna duda sobre los envíos, tallas o devoluciones? Aquí tienes respuestas inmediatas para ayudarte en tu compra.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`glassmorphism rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-primary-500/30 bg-dark-900/80' : 'border-dark-800/40 hover:border-dark-700'
                }`}
              >
                {/* Header */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left outline-none cursor-pointer"
                >
                  <span className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className={`h-5 w-5 flex-shrink-0 transition-colors ${isOpen ? 'text-accent-500' : 'text-dark-400'}`} />
                    <span className="font-display font-bold text-white text-base sm:text-lg">
                      {faq.q}
                    </span>
                  </span>
                  <ChevronDown className={`h-5 w-5 text-dark-400 flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'transform rotate-180 text-white' : ''
                  }`} />
                </button>

                {/* Body (Answer) */}
                <div className={`transition-all duration-300 ease-in-out ${
                  isOpen ? 'max-h-60 opacity-100 border-t border-dark-800/40' : 'max-h-0 opacity-0 pointer-events-none'
                }`}>
                  <p className="p-6 text-dark-300 text-sm sm:text-base leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
