import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Himnos | Compañía B-120",
};

const himnos = [
  {
    titulo: "Himno del Perú",
    secciones: [
      {
        tipo: "CORO",
        texto: "Somos libres, seámoslo siempre,\ny antes niegue sus luces el Sol,\nque faltemos al voto solemne\nque la Patria al Eterno elevó.",
      },
      {
        tipo: "ESTROFA",
        texto: "Largo tiempo el peruano oprimido\nla ominosa cadena arrastró;\ncondenado a una cruel servidumbre\nlargo tiempo en silencio gimió.",
      },
    ],
  },
  {
    titulo: "Himno Oficial del CGBVP",
    secciones: [
      {
        tipo: "CORO",
        texto: "Bomberos del Perú, honor y gloria,\nvuestro nombre jamás se olvidará;\nen las páginas de nuestra historia\nvuestro ejemplo siempre brillará.",
      },
      {
        tipo: "1° ESTROFA",
        texto: "Con valor y abnegación sin límites\ncada día vais al sacrificio;\ncon el fuego libráis la batalla\ncumpliendo vuestro santo oficio.",
      },
      {
        tipo: "2° ESTROFA",
        texto: "Voluntarios del pueblo, elegidos\npara dar la vida por los demás;\nen la lucha jamás os rendisteis,\nnunca atrás, siempre adelante, más.",
      },
    ],
  },
  {
    titulo: "Himno de la Compañía N°120",
    secciones: [
      {
        tipo: "HIMNO",
        texto: "Compañía ciento veinte\nde San Juan de Miraflores,\ncumpliendo con su deber\nde salvar nuestras labores.\n\nCon valor y decisión\nenfrentamos el peligro,\nnuestra noble institución\nes orgullo de este siglo.",
      },
    ],
  },
];

export default function HimnosPage() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-4xl font-black text-fire text-center uppercase mb-3">Himnos</h2>
        <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
          Nuestros himnos que nos recuerdan los valores de patria, honor y servicio.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {himnos.map(({ titulo, secciones }) => (
            <div
              key={titulo}
              className="bg-white rounded-2xl shadow-md p-6 backdrop-blur hover:-translate-y-1 transition-transform"
            >
              <h3 className="text-fire font-black text-lg mb-1 pb-2 border-b-2 border-fire/30">
                {titulo}
              </h3>
              <div className="mt-4 space-y-4">
                {secciones.map(({ tipo, texto }) => (
                  <div key={tipo}>
                    <h4 className="text-xs font-bold text-fire/60 tracking-widest mb-2">
                      — {tipo} —
                    </h4>
                    <p className="text-gray-600 text-sm italic text-center whitespace-pre-line leading-7">
                      {texto}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
