"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "INICIO", href: "/" },
  { label: "NOSOTROS", href: "/nosotros" },
  { label: "SERVICIOS", href: "/servicios" },
  { label: "HIMNOS", href: "/himnos" },
  { label: "CONTACTO", href: "/contacto" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-fire shadow-lg">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.jpg" alt="Logo B-120" width={44} height={44} className="rounded-full" />
          <span className="text-white font-bold text-lg leading-tight hidden sm:block">
            COMPAÑÍA B-120
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          <ul className="flex gap-1">
            {links.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
                      active
                        ? "bg-white/20 text-white"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/login"
            className="ml-4 px-4 py-1.5 bg-accent text-fire-dark font-bold text-sm rounded hover:bg-yellow-300 transition-colors"
          >
            INGRESAR
          </Link>
        </nav>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-fire-dark border-t border-white/10">
          <ul className="px-4 py-3 flex flex-col gap-1">
            {links.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2 rounded text-sm font-semibold transition-colors ${
                      active
                        ? "bg-white/20 text-white"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="block mt-2 px-3 py-2 bg-accent text-fire-dark font-bold text-sm rounded text-center"
              >
                INGRESAR
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
