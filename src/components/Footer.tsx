import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Servicios: [
    { label: "Consultoría ERP", href: "/servicios" },
    { label: "GRP Odoo", href: "/servicios" },
    { label: "SRI GovTech", href: "/servicios" },
    { label: "GTTP", href: "/servicios" },
    { label: "Agencia IA", href: "/servicios" },
    { label: "BPO Proyectos", href: "/servicios" },
  ],
  Empresa: [
    { label: "Productos Agencia IA", href: "/productos" },
    { label: "Quiénes Somos", href: "/nosotros" },
    { label: "Equipo", href: "/equipo" },
    { label: "Experiencia", href: "/experiencia" },
    { label: "Contacto", href: "/contacto" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl p-3 inline-block mb-6">
              <Image src="/logo-consisa.jpg" alt="CONSISA" width={140} height={52} className="h-12 w-auto object-contain" />
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4 max-w-xs">
              Consultoría y Sistemas S.A.S. — Transformando organizaciones colombianas con Odoo, SAP e Inteligencia Artificial desde 2008.
            </p>
            <p className="text-[#E8401C] font-bold text-lg mb-6">¡Conectando Juntos!</p>
            <div className="bg-white rounded-xl px-4 py-2.5 inline-flex items-center gap-3 mb-4">
              <Image src="/odoo-logo.png" alt="Odoo" width={621} height={196} className="h-7 w-auto" />
              <span className="w-px h-5 bg-gray-300" />
              <span className="text-[#714B67] text-xs font-extrabold uppercase tracking-widest">Partner Oficial</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Expertos SAP +17 años","Google Cloud","Anthropic — Claude API"].map(p => (
                <span key={p} className="bg-white/10 text-white/70 text-xs px-3 py-1.5 rounded-full border border-white/10">{p}</span>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">{section}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/60 text-sm hover:text-white transition-colors duration-200">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm text-center md:text-left">
              © 2008–2026 Consultoría y Sistemas S.A.S. — CONSISA. Todos los derechos reservados.<br className="md:hidden" />
              {" "}Av. 4 Norte No. 6N-67, Ed. Siglo XXI Of. 301, Cali, Colombia.
            </p>
            <a href="mailto:contacto@consisa.biz" className="text-white/40 text-sm hover:text-white transition-colors">
              contacto@consisa.biz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
