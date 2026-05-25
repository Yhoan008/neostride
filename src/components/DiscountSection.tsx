import React, { useState, useEffect } from 'react';
import { Mail, Clock, ShieldCheck, Sparkles, Copy, Check } from 'lucide-react';

export default function DiscountSection() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Countdown state (starts at 1 hour 45 minutes for conversion urgency)
  const [timeLeft, setTimeLeft] = useState(6300); // 1h 45m in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 6300; // Reset timer to loop and maintain urgency feel
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return {
      hours: hrs.toString().padStart(2, '0'),
      minutes: mins.toString().padStart(2, '0'),
      seconds: secs.toString().padStart(2, '0'),
    };
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      alert('Por favor introduce un correo electrónico válido.');
      return;
    }
    setIsSubmitted(true);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText('NEO20');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const time = formatTime(timeLeft);

  return (
    <section id="discount" className="py-20 relative bg-dark-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-accent-500/10 blur-[130px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Banner Card */}
        <div className="glassmorphism rounded-3xl p-8 sm:p-12 md:p-16 border border-accent-500/20 text-center relative overflow-hidden">
          {/* Ambient Glows Inside Card */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-accent-500/10 blur-[60px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary-500/10 blur-[60px] pointer-events-none"></div>

          {/* Sparkles Icon */}
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-accent-500/10 border border-accent-500/20 text-xs font-bold text-accent-400 mb-6 uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 text-accent-500" />
            <span>Beneficio de Lanzamiento Web</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Consigue un <span className="bg-gradient-to-r from-accent-400 to-accent-500 bg-clip-text text-transparent">20% de Descuento</span> Extra
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto mb-10">
            Regístrate abajo en 5 segundos y desbloquea un código exclusivo del 20% para tu primer par, además de **Envío Express Gratis** a tu puerta.
          </p>

          {/* Countdown Clock Display */}
          <div className="flex flex-col items-center mb-10">
            <span className="text-xs font-bold text-dark-400 uppercase tracking-widest flex items-center space-x-1.5 mb-3">
              <Clock className="h-4 w-4 text-accent-500" />
              <span>La oferta expira en:</span>
            </span>
            <div className="flex items-center space-x-3.5">
              <div className="flex flex-col items-center">
                <div className="bg-dark-950 border border-dark-800 rounded-2xl w-14 sm:w-20 py-3 text-white font-display font-black text-xl sm:text-3xl text-glow-accent">
                  {time.hours}
                </div>
                <span className="text-[10px] text-dark-400 font-bold uppercase mt-2">Horas</span>
              </div>
              <span className="text-white font-black text-xl sm:text-3xl animate-pulse">:</span>
              <div className="flex flex-col items-center">
                <div className="bg-dark-950 border border-dark-800 rounded-2xl w-14 sm:w-20 py-3 text-white font-display font-black text-xl sm:text-3xl text-glow-accent">
                  {time.minutes}
                </div>
                <span className="text-[10px] text-dark-400 font-bold uppercase mt-2">Mins</span>
              </div>
              <span className="text-white font-black text-xl sm:text-3xl animate-pulse">:</span>
              <div className="flex flex-col items-center">
                <div className="bg-dark-950 border border-dark-800 rounded-2xl w-14 sm:w-20 py-3 text-white font-display font-black text-xl sm:text-3xl text-glow-accent">
                  {time.seconds}
                </div>
                <span className="text-[10px] text-dark-400 font-bold uppercase mt-2">Segs</span>
              </div>
            </div>
          </div>

          {/* Active Email Form or Success Banner */}
          {!isSubmitted ? (
            <form onSubmit={handleEmailSubmit} className="max-w-md mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
                <div className="relative flex-grow">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-dark-400" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Introduce tu correo electrónico"
                    className="w-full pl-11 pr-4 py-4 rounded-xl bg-dark-950 border border-dark-800 focus:border-accent-500 focus:ring-1 focus:ring-accent-500/30 text-white placeholder-dark-400 text-sm outline-none transition-all duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-4 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-display font-bold text-sm tracking-wider uppercase shadow-lg shadow-accent-500/25 hover:shadow-accent-500/35 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                >
                  Reclamar Código
                </button>
              </div>

              {/* Secure guarantees below */}
              <div className="flex items-center justify-center space-x-6 text-[11px] text-dark-400 font-medium pt-2">
                <span className="flex items-center space-x-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Sin Spam Garantizado.</span>
                </span>
                <span>•</span>
                <span>4.8k Cupones Usados Hoy</span>
              </div>
            </form>
          ) : (
            <div className="max-w-md mx-auto p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4 animate-fade-in">
              <span className="text-2xl">🎉 ¡Felicidades! Cupón Desbloqueado</span>
              <p className="text-dark-300 text-sm">
                Utiliza el siguiente código al finalizar tu pedido en el carrito para obtener tu 20% de descuento automático.
              </p>
              
              <div className="flex items-center justify-between bg-dark-950 p-4 rounded-xl border border-emerald-500/20 font-mono text-lg font-bold text-white tracking-widest">
                <span className="text-emerald-400">NEO20</span>
                <button
                  onClick={handleCopyCode}
                  className="p-2 rounded-lg bg-dark-900 border border-dark-800 text-dark-300 hover:text-emerald-400 transition-colors flex items-center space-x-1.5 text-xs font-sans font-bold"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
              <span className="text-[10px] text-dark-400 block pt-1">
                * Cupón válido únicamente para las próximas 2 horas.
              </span>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
