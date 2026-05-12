import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicios | Compañía B-120",
  description: "Servicios de emergencia de la Compañía de Bomberos B-120.",
};

const servicios = [
  {
    icon: "🔥",
    titulo: "Extinción de Incendios",
    descripcion: "Combatimos incendios con equipos modernos y técnicas avanzadas para proteger vidas y bienes.",
    puntos: ["Incendios urbanos y forestales", "Equipos SCBA certificados", "Técnicas de extinción avanzadas", "Prevención de reincendio"],
  },
  {
    icon: "🚗",
    titulo: "Rescates y Salvamentos",
    descripcion: "Rescatamos personas atrapadas en situaciones de peligro con equipamiento especializado.",
    puntos: ["Rescate vehicular", "Espacios confinados", "Rescate en altura", "Búsqueda y rescate urbano"],
  },
  {
    icon: "🏥",
    titulo: "Primeros Auxilios",
    descripcion: "Brindamos atención médica de emergencia hasta la llegada de unidades especializadas.",
    puntos: ["RCP y DEA", "Manejo de trauma", "Estabilización de pacientes", "Coordinación con SAMU"],
  },
  {
    icon: "🏫",
    titulo: "Prevención Comunitaria",
    descripcion: "Educamos a la comunidad sobre prevención de incendios y actuación en emergencias.",
    puntos: ["Charlas en colegios", "Simulacros de evacuación", "Capacitación en primeros auxilios", "Campañas de prevención"],
  },
  {
    icon: "⚗️",
    titulo: "Servicios Especializados",
    descripcion: "Atendemos emergencias que requieren capacitación y equipamiento especializado.",
    puntos: ["Derrames de materiales peligrosos", "Incidentes con gas", "Apoyo en desastres naturales", "Emergencias químicas"],
  },
  {
    icon: "🕐",
    titulo: "Servicio 24/7",
    descripcion: "Nuestra guardia permanente garantiza respuesta inmediata a cualquier emergencia.",
    puntos: ["Central operativa 24h", "Guardias rotativas", "Tiempo de respuesta mínimo", "Coordinación interinstitucional"],
  },
];

export default function ServiciosPage() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-4xl font-black text-fire text-center uppercase mb-3">
          Nuestros Servicios
        </h2>
        <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
          Ofrecemos una amplia gama de servicios de emergencia para proteger a nuestra comunidad.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map(({ icon, titulo, descripcion, puntos }) => (
            <div
              key={titulo}
              className="bg-white rounded-2xl shadow-md p-6 hover:-translate-y-1 transition-transform"
            >
              <div className="text-4xl mb-3">{icon}</div>
              <h3 className="text-fire font-bold text-lg mb-2">{titulo}</h3>
              <p className="text-gray-500 text-sm mb-4">{descripcion}</p>
              <ul className="space-y-1">
                {puntos.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-fire font-bold mt-0.5">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
