import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto | Compañía B-120",
  description: "Contacta a la Compañía de Bomberos B-120. Emergencias: 116.",
};

const items = [
  {
    icon: "🚨",
    label: "Emergencias",
    value: "116",
    href: "tel:116",
    highlight: true,
  },
  {
    icon: "📍",
    label: "Dirección",
    value: "Pedro Miota con Jr. Paita, San Juan de Miraflores, Lima, Perú",
    href: "https://maps.google.com/?q=Pedro+Miota+Jr+Paita+San+Juan+de+Miraflores+Lima",
  },
  {
    icon: "📞",
    label: "Teléfono",
    value: "+51 1 276-5961",
    href: "tel:+5112765961",
  },
  {
    icon: "✉️",
    label: "Correo",
    value: "b-120@bomberosperu.gob.pe",
    href: "mailto:b-120@bomberosperu.gob.pe?subject=Consulta%20B-120",
  },
  {
    icon: "🕐",
    label: "Horario",
    value: "24 horas, 7 días a la semana",
    href: null,
  },
];

export default function ContactoPage() {
  return (
    <section className="py-20">
      <div className="max-w-2xl mx-auto px-5">
        <h2 className="text-4xl font-black text-fire text-center uppercase mb-3">Contacto</h2>
        <p className="text-center text-gray-500 mb-12">
          Ante una emergencia llama al <strong className="text-fire">116</strong>.
        </p>

        <div className="space-y-4">
          {items.map(({ icon, label, value, href, highlight }) => {
            const content = (
              <div
                className={`flex items-start gap-4 p-5 rounded-2xl shadow-md transition-transform hover:-translate-y-0.5 ${
                  highlight ? "bg-fire text-white" : "bg-white"
                }`}
              >
                <span className="text-3xl">{icon}</span>
                <div>
                  <p className={`text-xs font-bold tracking-widest uppercase ${highlight ? "text-white/70" : "text-gray-400"}`}>
                    {label}
                  </p>
                  <p className={`font-semibold text-lg ${highlight ? "text-white" : "text-gray-800"}`}>
                    {value}
                  </p>
                </div>
              </div>
            );

            return href ? (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
