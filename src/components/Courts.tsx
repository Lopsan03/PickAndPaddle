import { motion } from "motion/react";
import { CheckCircle2, Calendar } from "lucide-react";
import canchaPaddle from "../../images/canchaPaddle.avif";
import canchaPickleBall from "../../images/canchaPickleBall.png";

export default function Courts() {
  const courts = [
    {
      title: "Canchas de Pádel",
      count: "8 Canchas",
      image: canchaPaddle,
      features: [
        "Canchas profesionales",
        "Iluminación LED",
        "Césped artificial premium",
        "Cristales de alta calidad"
      ],
      color: "bg-brand-green",
      textColor: "text-brand-dark"
    },
    {
      title: "Canchas de Pickleball",
      count: "4 Canchas",
      image: canchaPickleBall,
      features: [
        "Canchas dedicadas",
        "Superficie profesional",
        "Redes reglamentarias",
        "Espacio amplio"
      ],
      color: "bg-brand-accent",
      textColor: "text-brand-dark"
    }
  ];

  return (
    <section id="canchas" className="py-24 bg-brand-teal/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-brand-green font-bold uppercase tracking-widest mb-4">Nuestras Instalaciones</p>
          <h2 className="text-5xl md:text-6xl font-display font-extrabold mb-6">Canchas de Clase Mundial</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Disfruta de instalaciones premium diseñadas para maximizar tu rendimiento y diversión en cada partido.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {courts.map((court, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={court.image}
                  alt={court.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-brand-green text-brand-dark font-bold px-4 py-1 rounded-full text-sm">
                  {court.count}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold mb-6">{court.title}</h3>
                <ul className="space-y-4 mb-8">
                  {court.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-white/70">
                      <CheckCircle2 size={20} className="text-brand-green" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:opacity-90 ${court.color} ${court.textColor}`}>
                  <Calendar size={20} />
                  Reservar Ahora
                </button>
              </div>
            </motion.div>
          ))}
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
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-[10px] uppercase tracking-widest text-white/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
