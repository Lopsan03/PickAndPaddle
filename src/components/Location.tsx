import { motion } from "motion/react";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-brand-green font-bold uppercase tracking-widest mb-4">Encuéntranos</p>
          <h2 className="text-5xl md:text-6xl font-display font-extrabold mb-6">Ubicación & Contacto</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Estamos ubicados en el corazón de Cumbres Poniente, fácil acceso y estacionamiento disponible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden h-[500px] border border-white/10"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.381395567341!2d-100.4194444!3d25.7247222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662970000000001%3A0x0!2zMjXCsDQzJzI5LjAiTiAxMDDCsDI1JzA5LjkiVw!5e0!3m2!1ses-419!2smx!4v1710000000000!5m2!1ses-419!2smx"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 flex items-start gap-6"
            >
              <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="text-brand-green" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Dirección</h3>
                <p className="text-white/60 mb-4">
                  Av. Valle de Cumbres & Alejandro de Rodas, Cumbres, 66035 Mitras Poniente, N.L.
                </p>
                <a href="https://maps.google.com" target="_blank" className="text-brand-green font-bold text-sm flex items-center gap-2 hover:underline">
                  Ver en Maps <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 flex items-start gap-6"
            >
              <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="text-brand-green" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Teléfono</h3>
                <p className="text-white/60 mb-4">+52 81 1578 0599</p>
                <a href="tel:+528115780599" className="text-brand-green font-bold text-sm flex items-center gap-2 hover:underline">
                  Llamar Ahora <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 flex items-start gap-6"
            >
              <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="text-brand-green" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Horarios</h3>
                <p className="text-white/60">Lunes a Domingo</p>
                <p className="text-brand-green font-bold text-sm">Abierto todos los días</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-brand-green p-8 rounded-3xl text-brand-dark"
            >
              <h3 className="text-2xl font-extrabold mb-4 text-center">¿Listo para jugar?</h3>
              <p className="mb-6 text-center font-medium opacity-80">Reserva tu cancha ahora y vive la experiencia Pick and Padel</p>
              <button className="w-full bg-brand-dark text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                <Phone size={20} />
                Llamar para Reservar
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
