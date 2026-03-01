import { Instagram, Facebook, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="bg-brand-teal p-3 rounded-xl inline-block mb-6">
              <span className="font-display font-extrabold text-2xl tracking-tighter leading-none">
                PICK &<br />PADEL
              </span>
            </div>
            <p className="text-white/50 italic mb-8">Pasión por el Pádel y el Pickleball</p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/pickandpadel/" target="_blank" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-green hover:text-brand-dark transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61574457867087" target="_blank" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-green hover:text-brand-dark transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Enlaces Rápidos</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#inicio" className="hover:text-brand-green transition-colors">Inicio</a></li>
              <li><a href="#nosotros" className="hover:text-brand-green transition-colors">Nosotros</a></li>
              <li><a href="#canchas" className="hover:text-brand-green transition-colors">Canchas</a></li>
              <li><a href="#ubicacion" className="hover:text-brand-green transition-colors">Ubicación</a></li>
              <li><a href="#contacto" className="hover:text-brand-green transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contacto</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-brand-green shrink-0" size={20} />
                <p className="text-white/50 text-sm">
                  Av. Valle de Cumbres & Alejandro de Rodas, Cumbres, 66035 Mitras Poniente, N.L.
                </p>
              </div>
              <div className="flex gap-4">
                <Phone className="text-brand-green shrink-0" size={20} />
                <p className="text-white/50 text-sm">+52 81 1578 0599</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 text-center">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Pick and Padel. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
