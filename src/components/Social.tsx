import { motion } from "motion/react";
import { Instagram, Facebook, ExternalLink } from "lucide-react";

export default function Social() {
  const platforms = [
    {
      name: "Instagram",
      handle: "@pickandpadel",
      url: "https://www.instagram.com/pickandpadel/",
      icon: <Instagram size={32} />,
      color: "bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045]",
      description: "Síguenos para fotos, eventos y más"
    },
    {
      name: "Facebook",
      handle: "Pick and Padel",
      url: "https://www.facebook.com/profile.php?id=61574457867087",
      icon: <Facebook size={32} />,
      color: "bg-[#1877F2]",
      description: "Únete a nuestra comunidad"
    }
  ];

  return (
    <section id="contacto" className="py-24 bg-gradient-to-b from-brand-dark to-brand-teal/20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-brand-green font-bold uppercase tracking-widest mb-4">Conéctate</p>
        <h2 className="text-5xl md:text-6xl font-display font-extrabold mb-6">Síguenos en Redes</h2>
        <p className="text-white/60 max-w-2xl mx-auto text-lg mb-16">
          Mantente al día con eventos, torneos, promociones y todo lo que pasa en Pick and Padel
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {platforms.map((platform, index) => (
            <motion.a
              key={index}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card p-8 flex flex-col items-center group relative overflow-hidden"
            >
              <div className={`w-16 h-16 ${platform.color} rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform shadow-lg`}>
                {platform.icon}
              </div>
              <h3 className="text-2xl font-bold mb-1">{platform.name}</h3>
              <p className="text-brand-green font-medium mb-4">{platform.handle}</p>
              <p className="text-white/50 text-sm mb-8">{platform.description}</p>
              
              <div className="absolute top-6 right-6 text-white/20 group-hover:text-white/50 transition-colors">
                <ExternalLink size={20} />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 text-white/40 font-medium"
        >
          ¡Etiquétanos en tus fotos con <span className="text-brand-green">#PickAndPadel</span>!
        </motion.p>
      </div>
    </section>
  );
}
