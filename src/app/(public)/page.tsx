import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-gradient-to-br from-fire-dark via-fire to-fire-light">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Logo background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Image
          src="/logo.jpg"
          alt=""
          width={400}
          height={400}
          className="opacity-10 rounded-full"
          aria-hidden
        />
      </div>

      {/* Floating decorations */}
      {[0, 2, 4, 1].map((delay, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/5 border border-white/10 animate-float"
          style={{
            width: [80, 120, 60, 100][i],
            height: [80, 120, 60, 100][i],
            top: ["10%", "70%", "20%", "60%"][i],
            left: ["5%", "8%", "85%", "80%"][i],
            animationDelay: `${delay}s`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-5 py-20 text-center text-white">
        {/* Badge */}
        <div className="inline-block bg-white/15 backdrop-blur border border-white/20 rounded-full px-6 py-2 text-sm font-semibold tracking-widest mb-8 animate-fade-in-down">
          COMPAÑÍA B-120
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-7xl font-black uppercase leading-none mb-4 animate-fade-in-up [animation-delay:0.2s]">
          DIOS PATRIA
        </h1>
        <h1 className="text-4xl sm:text-6xl font-black uppercase leading-none mb-6 animate-fade-in-up [animation-delay:0.3s]">
          HUMANIDAD
        </h1>

        <p className="text-xl sm:text-2xl font-light mb-4 animate-fade-in-up [animation-delay:0.4s]">
          Compañía de Bomberos B-120
        </p>
        <p className="max-w-xl mx-auto text-white/80 text-base mb-10 animate-fade-in-up [animation-delay:0.5s]">
          Protegiendo vidas y bienes de nuestra comunidad con valor, disciplina y entrega total. Disponibles las 24 horas, los 7 días de la semana.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4 mb-14 animate-fade-in-up [animation-delay:0.6s]">
          <Link
            href="/servicios"
            className="px-8 py-4 bg-white text-fire font-bold rounded-full hover:bg-accent hover:text-black transition-all duration-300 shadow-lg"
          >
            🔥 Nuestros Servicios
          </Link>
          <Link
            href="/contacto"
            className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-fire transition-all duration-300"
          >
            📞 Contacto de Emergencia
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 animate-fade-in-up [animation-delay:0.8s]">
          {[
            { icon: "🕐", number: "24/7", label: "Disponibles" },
            { icon: "📞", number: "116", label: "Emergencias" },
            { icon: "📅", number: "26/04/1997", label: "Fundación" },
          ].map(({ icon, number, label }) => (
            <div
              key={label}
              className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl px-6 py-4 text-center min-w-[130px]"
            >
              <div className="text-2xl mb-1">{icon}</div>
              <div className="text-2xl font-bold">{number}</div>
              <div className="text-white/70 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
