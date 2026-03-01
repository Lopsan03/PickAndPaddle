import { motion } from "motion/react";
import { Target, Users, Trophy, Sparkles } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Target className="text-brand-green" />,
      title: "Canchas Profesionales",
      description: "Instalaciones de primer nivel diseñadas para el máximo rendimiento y disfrute del juego."
    },
    {
      icon: <Users className="text-brand-green" />,
      title: "Comunidad Activa",
      description: "Únete a una comunidad apasionada de jugadores de todos los niveles y edades."
    },
    {
      icon: <Trophy className="text-brand-green" />,
      title: "Todos los Niveles",
      description: "Desde principiantes hasta jugadores competitivos, hay espacio para todos."
    },
    {
      icon: <Sparkles className="text-brand-green" />,
      title: "Experiencia Premium",
      description: "Ambiente moderno y servicios de calidad para una experiencia deportiva única."
    }
  ];

  return (
    <section id="nosotros" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-brand-green font-bold uppercase tracking-widest mb-4">Sobre Nosotros</p>
            <h2 className="text-5xl md:text-6xl font-display font-extrabold mb-8 leading-tight">
              Más que un club, <span className="text-brand-green">una comunidad</span>
            </h2>
            <div className="space-y-6 text-lg text-white/70">
              <p>
                <strong className="text-white">Pick and Padel</strong> es el destino definitivo para los amantes del pádel y el pickleball en Cumbres Poniente. Contamos con instalaciones de primer nivel, incluyendo <span className="text-brand-green font-bold">8 canchas de pádel</span> y <span className="text-brand-green font-bold">4 canchas de pickleball</span>, diseñadas para ofrecerte la mejor experiencia deportiva.
              </p>
              <p>
                Ya seas un jugador principiante buscando aprender, o un atleta competitivo perfeccionando tu técnica, nuestro club es el lugar perfecto para ti. Únete a nuestra comunidad y vive tu pasión por el deporte.
              </p>
            </div>

            <div className="glass-card mt-12 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3">
                {[
                  { label: "Canchas Totales", value: "12" },
                  { label: "Deportes", value: "2" },
                  { label: "Pasión", value: "100%" }
                ].map((stat, i) => (
                  <div
                    key={i}
                    className={`p-6 text-center ${i < 2 ? "border-b border-white/25 md:border-b-0 md:border-r" : ""} md:border-white/25`}
                  >
                    <p className="text-4xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-white/50 uppercase tracking-widest mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
