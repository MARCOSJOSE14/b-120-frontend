"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-30 w-56 bg-fire text-white flex flex-col shrink-0 transform transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/20">
          <Image src="/logo.jpg" alt="Logo" width={36} height={36} className="rounded-full" />
          <span className="font-bold text-sm leading-tight">Compañía B-120</span>
        </div>
        <nav className="flex-1 py-4">
          <ul className="space-y-1 px-2">
            <li>
              <Link
                href="/admin/personal"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded text-sm hover:bg-white/10 transition-colors"
              >
                🧑‍🚒 Personal
              </Link>
            </li>
          </ul>
        </nav>
        <div className="px-5 py-4 border-t border-white/20">
          <a href="/" className="text-xs text-white/60 hover:text-white transition-colors">
            ← Volver al sitio
          </a>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3 bg-fire text-white">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex flex-col gap-1.5"
            aria-label="Abrir menú"
          >
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
          </button>
          <span className="font-bold text-sm">Panel de Administración</span>
        </div>

        <main className="flex-1 bg-gray-50 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
