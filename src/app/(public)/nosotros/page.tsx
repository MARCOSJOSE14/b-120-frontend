import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Nuestros Efectivos | Compañía B-120",
  description: "Conoce al equipo de la Compañía de Bomberos B-120.",
};

type Efectivo = {
  id: number;
  nombre: string;
  cargo: string;
  codigo: string | null;
  fotoUrl: string | null;
};

async function getEfectivos(): Promise<Efectivo[]> {
  try {
    const res = await fetch("http://localhost:3001/personal", { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function NosotrosPage() {
  const efectivos = await getEfectivos();

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-4xl font-black text-fire text-center uppercase mb-3">
          Nuestros Efectivos
        </h2>
        <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
          Conoce al valiente equipo que protege nuestra comunidad día y noche.
        </p>

        {efectivos.length === 0 ? (
          <p className="text-center text-gray-400">No hay datos disponibles.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {efectivos.map((e) => (
              <div
                key={e.id}
                className="bg-white rounded-2xl shadow-md p-6 text-center hover:-translate-y-1 transition-transform"
              >
                {e.fotoUrl ? (
                  <Image
                    src={e.fotoUrl}
                    alt={e.nombre || e.cargo}
                    width={100}
                    height={100}
                    className="rounded-full mx-auto mb-4 border-4 border-fire object-cover w-24 h-24"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gray-200 mx-auto mb-4 flex items-center justify-center text-4xl">
                    🧑‍🚒
                  </div>
                )}
                <h3 className="text-fire font-bold text-lg">{e.cargo}</h3>
                {e.nombre && <p className="text-gray-700 mt-1">{e.nombre}</p>}
                {e.codigo && <p className="text-gray-400 text-sm mt-1">{e.codigo}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
