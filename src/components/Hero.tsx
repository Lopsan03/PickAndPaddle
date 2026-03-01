import { motion } from "motion/react";
import { Calendar, MessageCircle, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1626224580175-340ad0e3a766?q=80&w=2070&auto=format&fit=crop"
          alt="Padel Court"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/60 to-brand-dark"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8"
        >
          <MapPin size={16} className="text-brand-green" />
          <span className="text-sm font-medium">Cumbres Poniente, Nuevo León</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold mb-6 leading-[0.9] tracking-tight"
        >
          Tu club de <br />
          <span className="text-brand-green italic">Pádel y Pickleball</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-8 mb-12"
        >
          <div className="text-center">
            <p className="text-4xl font-bold text-white">8</p>
            <p className="text-sm text-white/60 uppercase tracking-widest">Canchas de Pádel</p>
          </div>
          <div className="w-px h-12 bg-white/20 hidden sm:block"></div>
          <div className="text-center">
            <p className="text-4xl font-bold text-white">4</p>
            <p className="text-sm text-white/60 uppercase tracking-widest">Canchas de Pickleball</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="btn-primary w-full sm:w-auto">
            <Calendar size={20} />
            Reservar Cancha
          </button>
          <button className="btn-secondary w-full sm:w-auto">
            <MessageCircle size={20} />
            Contáctanos
          </button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-current rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}
