"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const API = "http://localhost:3001/personal";

type Efectivo = {
  id: string;
  nombre: string;
  cargo: string;
  codigo: string | null;
  fotoUrl: string | null;
  orden: number;
};

type FormData = {
  nombre: string;
  cargo: string;
  codigo: string;
  fotoUrl: string;
};

const emptyForm: FormData = { nombre: "", cargo: "", codigo: "", fotoUrl: "" };

function getToken() {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith("token="))
    ?.split("=")[1] ?? "";
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-bold text-lg text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">
            ×
          </button>
        </div>
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  );
}

function EfectivoForm({
  initial,
  loading,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  initial: FormData;
  loading: boolean;
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
  submitLabel: string;
}) {
  const [form, setForm] = useState(initial);

  function set(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4"
    >
      <div>
        <Label htmlFor="nombre">Nombre</Label>
        <Input
          id="nombre"
          value={form.nombre}
          onChange={(e) => set("nombre", e.target.value)}
          required
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor="cargo">Cargo</Label>
        <Input
          id="cargo"
          value={form.cargo}
          onChange={(e) => set("cargo", e.target.value)}
          required
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor="codigo">Código</Label>
        <Input
          id="codigo"
          value={form.codigo}
          onChange={(e) => set("codigo", e.target.value)}
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor="fotoUrl">URL de foto</Label>
        <Input
          id="fotoUrl"
          value={form.fotoUrl}
          onChange={(e) => set("fotoUrl", e.target.value)}
          className="mt-1"
          placeholder="https://..."
        />
      </div>
      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={loading} className="flex-1 bg-fire hover:bg-fire-dark text-white">
          {loading ? "Guardando..." : submitLabel}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancelar
        </Button>
      </div>
    </form>
  );
}

export default function AdminPersonalPage() {
  const [efectivos, setEfectivos] = useState<Efectivo[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [showCreate, setShowCreate] = useState(false);
  const [editing, setEditing] = useState<Efectivo | null>(null);
  const [deleting, setDeleting] = useState<Efectivo | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(API, { cache: "no-store" });
      setEfectivos(res.ok ? await res.json() : []);
    } catch {
      setEfectivos([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(data: FormData) {
    setSaving(true);
    setError("");
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          nombre: data.nombre,
          cargo: data.cargo,
          codigo: data.codigo || undefined,
          fotoUrl: data.fotoUrl || undefined,
        }),
      });
      if (!res.ok) throw new Error("Error al crear");
      setShowCreate(false);
      await load();
    } catch {
      setError("No se pudo crear el efectivo.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(data: FormData) {
    if (!editing) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`${API}/${editing.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          nombre: data.nombre,
          cargo: data.cargo,
          codigo: data.codigo || undefined,
          fotoUrl: data.fotoUrl || undefined,
        }),
      });
      if (!res.ok) throw new Error("Error al actualizar");
      setEditing(null);
      await load();
    } catch {
      setError("No se pudo actualizar el efectivo.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleting) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`${API}/${deleting.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (!res.ok) throw new Error("Error al eliminar");
      setDeleting(null);
      await load();
    } catch {
      setError("No se pudo eliminar el efectivo.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-black text-fire">Personal</h1>
        <Button
          onClick={() => setShowCreate(true)}
          className="bg-fire hover:bg-fire-dark text-white shrink-0"
        >
          + Nuevo efectivo
        </Button>
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Orden</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Cargo</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Nombre</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Código</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center text-gray-400 py-10">
                  Cargando...
                </td>
              </tr>
            ) : efectivos.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-gray-400 py-10">
                  Sin datos. Asegúrate que el backend esté corriendo.
                </td>
              </tr>
            ) : (
              efectivos.map((e) => (
                <tr key={e.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-400">{e.orden}</td>
                  <td className="px-4 py-3 font-medium text-fire">{e.cargo}</td>
                  <td className="px-4 py-3">
                    {e.nombre || <span className="text-gray-300 italic">Sin asignar</span>}
                  </td>
                  <td className="px-4 py-3 text-gray-500">{e.codigo || "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2 justify-end">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setEditing(e)}
                      >
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => setDeleting(e)}
                      >
                        Eliminar
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {loading ? (
          <p className="text-center text-gray-400 py-10">Cargando...</p>
        ) : efectivos.length === 0 ? (
          <p className="text-center text-gray-400 py-10">Sin datos.</p>
        ) : (
          efectivos.map((e) => (
            <div key={e.id} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-fire">{e.cargo}</p>
                  <p className="text-gray-800 mt-0.5">
                    {e.nombre || <span className="text-gray-300 italic">Sin asignar</span>}
                  </p>
                  {e.codigo && <p className="text-xs text-gray-400 mt-1">Código: {e.codigo}</p>}
                </div>
                <span className="text-xs text-gray-300">#{e.orden}</span>
              </div>
              <div className="flex gap-2 mt-3">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setEditing(e)}
                >
                  Editar
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                  onClick={() => setDeleting(e)}
                >
                  Eliminar
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create modal */}
      {showCreate && (
        <Modal title="Nuevo efectivo" onClose={() => setShowCreate(false)}>
          <EfectivoForm
            initial={emptyForm}
            loading={saving}
            onSubmit={handleCreate}
            onCancel={() => setShowCreate(false)}
            submitLabel="Crear efectivo"
          />
        </Modal>
      )}

      {/* Edit modal */}
      {editing && (
        <Modal title="Editar efectivo" onClose={() => setEditing(null)}>
          <EfectivoForm
            initial={{
              nombre: editing.nombre,
              cargo: editing.cargo,
              codigo: editing.codigo ?? "",
              fotoUrl: editing.fotoUrl ?? "",
            }}
            loading={saving}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
            submitLabel="Guardar cambios"
          />
        </Modal>
      )}

      {/* Delete confirmation */}
      {deleting && (
        <Modal title="Confirmar eliminación" onClose={() => setDeleting(null)}>
          <p className="text-gray-600 mb-6">
            ¿Eliminar a <span className="font-semibold text-gray-800">{deleting.nombre || deleting.cargo}</span>? Esta acción no se puede deshacer.
          </p>
          <div className="flex gap-3">
            <Button
              onClick={handleDelete}
              disabled={saving}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
            >
              {saving ? "Eliminando..." : "Eliminar"}
            </Button>
            <Button variant="outline" onClick={() => setDeleting(null)} className="flex-1">
              Cancelar
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
