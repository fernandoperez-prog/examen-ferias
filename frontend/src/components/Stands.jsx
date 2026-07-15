import { useEffect, useState } from 'react';
import { api } from '../api';

const FORM_VACIO = {
  feria: '',
  nombre_proyecto: '',
  emprendedor: '',
  estado_participacion: 'pendiente',
};

const COLOR_ESTADO = {
  pendiente: 'bg-yellow-100 text-yellow-800',
  confirmado: 'bg-green-100 text-green-800',
  cancelado: 'bg-red-100 text-red-800',
};

export default function Stands() {
  const [stands, setStands] = useState([]);
  const [ferias, setFerias] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [form, setForm] = useState(FORM_VACIO);
  const [imagen, setImagen] = useState(null);
  const [editId, setEditId] = useState(null);
  const [errores, setErrores] = useState({});

  const cargar = () =>
    api
      .get('/stands/', { params: filtro ? { estado_participacion: filtro } : {} })
      .then((r) => setStands(r.data));

  useEffect(() => {
    api.get('/ferias/').then((r) => setFerias(r.data));
  }, []);

  useEffect(() => {
    cargar();
  }, [filtro]);

  const validar = () => {
    const e = {};
    if (!form.feria) e.feria = 'Seleccione una feria';
    if (form.nombre_proyecto.trim().length < 3) e.nombre_proyecto = 'Mínimo 3 caracteres';
    if (!form.emprendedor.trim()) e.emprendedor = 'El emprendedor es requerido';
    if (!editId && !imagen) e.imagen = 'La imagen del proyecto es obligatoria';
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const guardar = async () => {
    if (!validar()) return;
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (imagen) fd.append('imagen_proyecto', imagen);
    try {
      if (editId) {
        await api.patch(`/stands/${editId}/`, fd);
      } else {
        await api.post('/stands/', fd);
      }
      limpiar();
      cargar();
    } catch (err) {
      setErrores(err.response?.data || { general: 'Error al guardar' });
    }
  };

  const limpiar = () => {
    setForm(FORM_VACIO);
    setImagen(null);
    setEditId(null);
    setErrores({});
  };

  const editar = (s) => {
    setEditId(s.id);
    setForm({
      feria: s.feria,
      nombre_proyecto: s.nombre_proyecto,
      emprendedor: s.emprendedor,
      estado_participacion: s.estado_participacion,
    });
    setErrores({});
  };

  const eliminar = async (id) => {
    if (confirm('¿Eliminar este stand?')) {
      await api.delete(`/stands/${id}/`);
      cargar();
    }
  };

  return (
    <div>
      <div className="mb-4 bg-white p-3 rounded-xl shadow flex flex-col sm:flex-row gap-2 items-start sm:items-center">
        <label className="font-semibold">Filtrar por estado de participación:</label>
        <select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="border rounded-lg p-2 bg-white"
        >
          <option value="">Todos</option>
          <option value="pendiente">Pendiente</option>
          <option value="confirmado">Confirmado</option>
          <option value="cancelado">Cancelado</option>
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="bg-white p-4 rounded-xl shadow h-fit">
          <h2 className="font-bold text-lg mb-3">{editId ? 'Editar Stand' : 'Nuevo Stand'}</h2>

          <div className="mb-2">
            <select
              className="w-full border rounded-lg p-2"
              value={form.feria}
              onChange={(e) => setForm({ ...form, feria: e.target.value })}
            >
              <option value="">-- Seleccione feria --</option>
              {ferias.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.nombre}
                </option>
              ))}
            </select>
            {errores.feria && <p className="text-red-600 text-sm">{errores.feria}</p>}
          </div>

          <div className="mb-2">
            <input
              className="w-full border rounded-lg p-2"
              placeholder="Nombre del proyecto"
              value={form.nombre_proyecto}
              onChange={(e) => setForm({ ...form, nombre_proyecto: e.target.value })}
            />
            {errores.nombre_proyecto && (
              <p className="text-red-600 text-sm">{errores.nombre_proyecto}</p>
            )}
          </div>

          <div className="mb-2">
            <input
              className="w-full border rounded-lg p-2"
              placeholder="Nombre del emprendedor"
              value={form.emprendedor}
              onChange={(e) => setForm({ ...form, emprendedor: e.target.value })}
            />
            {errores.emprendedor && <p className="text-red-600 text-sm">{errores.emprendedor}</p>}
          </div>

          <div className="mb-2">
            <label className="text-sm text-gray-600">Estado de participación</label>
            <select
              className="w-full border rounded-lg p-2"
              value={form.estado_participacion}
              onChange={(e) => setForm({ ...form, estado_participacion: e.target.value })}
            >
              <option value="pendiente">Pendiente</option>
              <option value="confirmado">Confirmado</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="text-sm text-gray-600">Imagen del proyecto</label>
            <input
              type="file"
              accept="image/*"
              className="w-full text-sm"
              onChange={(e) => setImagen(e.target.files[0])}
            />
            {errores.imagen && <p className="text-red-600 text-sm">{errores.imagen}</p>}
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
          {stands.map((s) => (
            <div key={s.id} className="bg-white rounded-xl shadow overflow-hidden">
              <img
                src={s.imagen_proyecto}
                alt={s.nombre_proyecto}
                className="h-36 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold">{s.nombre_proyecto}</h3>
                <p className="text-sm text-gray-600">
                  👤 {s.emprendedor} · 🎪 {s.feria_nombre}
                </p>
                <span
                  className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-semibold ${COLOR_ESTADO[s.estado_participacion]}`}
                >
                  {s.estado_participacion}
                </span>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => editar(s)}
                    className="flex-1 bg-amber-500 text-white py-1 rounded-lg hover:bg-amber-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminar(s.id)}
                    className="flex-1 bg-red-600 text-white py-1 rounded-lg hover:bg-red-700"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
          {stands.length === 0 && (
            <p className="text-gray-500 col-span-full">No hay stands con ese estado.</p>
          )}
        </div>
      </div>
    </div>
  );
}