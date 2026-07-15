import { useEffect, useState } from 'react';
import { api } from '../api';

const FORM_VACIO = { nombre: '', lugar: '', fecha_inicio: '', fecha_fin: '' };

export default function Ferias() {
  const [ferias, setFerias] = useState([]);
  const [form, setForm] = useState(FORM_VACIO);
  const [afiche, setAfiche] = useState(null);
  const [editId, setEditId] = useState(null);
  const [errores, setErrores] = useState({});

  const cargar = () => api.get('/ferias/').then((r) => setFerias(r.data));

  useEffect(() => {
    cargar();
  }, []);

  const validar = () => {
    const e = {};
    if (form.nombre.trim().length < 3) e.nombre = 'Mínimo 3 caracteres';
    if (!form.lugar.trim()) e.lugar = 'El lugar es requerido';
    if (!form.fecha_inicio) e.fecha_inicio = 'Requerido';
    if (!form.fecha_fin) e.fecha_fin = 'Requerido';
    if (form.fecha_inicio && form.fecha_fin && form.fecha_fin < form.fecha_inicio) {
      e.fecha_fin = 'Debe ser posterior a la fecha de inicio';
    }
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const guardar = async () => {
    if (!validar()) return;
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (afiche) fd.append('afiche', afiche);
    try {
      if (editId) {
        await api.patch(`/ferias/${editId}/`, fd);
      } else {
        await api.post('/ferias/', fd);
      }
      limpiar();
      cargar();
    } catch (err) {
      setErrores(err.response?.data || { general: 'Error al guardar' });
    }
  };

  const limpiar = () => {
    setForm(FORM_VACIO);
    setAfiche(null);
    setEditId(null);
    setErrores({});
  };

  const editar = (f) => {
    setEditId(f.id);
    setForm({
      nombre: f.nombre,
      lugar: f.lugar,
      fecha_inicio: f.fecha_inicio,
      fecha_fin: f.fecha_fin,
    });
    setErrores({});
  };

  const eliminar = async (id) => {
    if (confirm('¿Eliminar esta feria y todos sus stands?')) {
      await api.delete(`/ferias/${id}/`);
      cargar();
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="bg-white p-4 rounded-xl shadow md:col-span-1 h-fit">
        <h2 className="font-bold text-lg mb-3">{editId ? 'Editar Feria' : 'Nueva Feria'}</h2>

        <div className="mb-2">
          <input
            className="w-full border rounded-lg p-2"
            placeholder="Nombre de la feria"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          />
          {errores.nombre && <p className="text-red-600 text-sm">{errores.nombre}</p>}
        </div>

        <div className="mb-2">
          <input
            className="w-full border rounded-lg p-2"
            placeholder="Lugar"
            value={form.lugar}
            onChange={(e) => setForm({ ...form, lugar: e.target.value })}
          />
          {errores.lugar && <p className="text-red-600 text-sm">{errores.lugar}</p>}
        </div>

        <div className="mb-2">
          <label className="text-sm text-gray-600">Fecha inicio</label>
          <input
            type="date"
            className="w-full border rounded-lg p-2"
            value={form.fecha_inicio}
            onChange={(e) => setForm({ ...form, fecha_inicio: e.target.value })}
          />
          {errores.fecha_inicio && <p className="text-red-600 text-sm">{errores.fecha_inicio}</p>}
        </div>

        <div className="mb-2">
          <label className="text-sm text-gray-600">Fecha fin</label>
          <input
            type="date"
            className="w-full border rounded-lg p-2"
            value={form.fecha_fin}
            onChange={(e) => setForm({ ...form, fecha_fin: e.target.value })}
          />
          {errores.fecha_fin && <p className="text-red-600 text-sm">{errores.fecha_fin}</p>}
        </div>

        <div className="mb-3">
          <label className="text-sm text-gray-600">Afiche (imagen)</label>
          <input
            type="file"
            accept="image/*"
            className="w-full text-sm"
            onChange={(e) => setAfiche(e.target.files[0])}
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={guardar}
            className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
          >
            {editId ? 'Actualizar' : 'Guardar'}
          </button>
          {editId && (
            <button onClick={limpiar} className="px-4 bg-gray-300 rounded-lg hover:bg-gray-400">
              Cancelar
            </button>
          )}
        </div>
      </div>

      <div className="md:col-span-2 grid gap-4 sm:grid-cols-2">
        {ferias.map((f) => (
          <div key={f.id} className="bg-white rounded-xl shadow overflow-hidden">
            {f.afiche && (
              <img src={f.afiche} alt={f.nombre} className="h-36 w-full object-cover" />
            )}
            <div className="p-4">
              <h3 className="font-bold">{f.nombre}</h3>
              <p className="text-sm text-gray-600">📍 {f.lugar}</p>
              <p className="text-sm text-gray-500">
                📅 {f.fecha_inicio} → {f.fecha_fin}
              </p>
              <p className="text-xs text-indigo-600 mt-1">{f.total_stands} stand(s)</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => editar(f)}
                  className="flex-1 bg-amber-500 text-white py-1 rounded-lg hover:bg-amber-600"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminar(f.id)}
                  className="flex-1 bg-red-600 text-white py-1 rounded-lg hover:bg-red-700"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
        {ferias.length === 0 && (
          <p className="text-gray-500 col-span-full">No hay ferias registradas todavía.</p>
        )}
      </div>
    </div>
  );
}