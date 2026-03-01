import { motion } from "motion/react";
import { Phone } from "lucide-react";

export default function Navbar() {
  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Canchas", href: "#canchas" },
    { name: "Ubicación", href: "#ubicacion" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/80 backdrop-blur-lg border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="bg-brand-teal p-2 rounded-lg">
              <span className="font-display font-extrabold text-xl tracking-tighter leading-none">
                PICK &<br />PADEL
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-brand-green transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <a 
            href="tel:+528115780599"
            className="bg-brand-green text-brand-dark px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <Phone size={16} />
            <span className="hidden sm:inline">Llamar</span>
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
