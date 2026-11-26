import React, { useState, useEffect } from "react";
import { 
  Sparkles, Plus, Trash2, Calendar, MapPin, Clock, 
  CloudRain, Camera, Info, ShieldAlert, Filter, ArrowLeft, Eye, User, Telescope
} from "lucide-react";

const IMAGEN_FONDO = "https://d28upluuwx8m8h.cloudfront.net/images/uploads/stars_1778545529918.jpg";

// Datos iniciales completos (2 registros para Astronomía y 2 para Aves, más los demás)
const OBSERVACIONES_INICIALES = [
  {
    id: 1,
    titulo: "Halo solar sobre Santo Domingo",
    fechaHora: "2026-06-12T14:30",
    ubicacion: "Distrito Nacional, Santo Domingo",
    lat: 18.4861,
    lng: -69.9312,
    duracion: "45 minutos",
    categoria: "Fenómeno atmosférico",
    condiciones: "Bruma",
    descripcion: "Impresionante círculo luminoso alrededor del sol visible desde el centro de la capital.",
    foto: "https://i0.wp.com/www.atmosfera.unam.mx/wp-content/uploads/2017/05/halo.jpg?fit=2048%2C1365&ssl=1",
    creadoEn: "2026-06-12"
  },
  {
    id: 2,
    titulo: "Conjunción de la Luna y Júpiter",
    fechaHora: "2026-04-15T21:00",
    ubicacion: "Jarabacoa, La Vega",
    lat: 19.1159,
    lng: -70.6366,
    duracion: "120 minutos",
    categoria: "Astronomía",
    condiciones: "Despejado",
    descripcion: "Conjunción cercana visible a simple vista y con binoculares hacia el horizonte oeste desde la zona montañosa.",
    foto: "https://media.es.wired.com/photos/64f60b24b54dce9738808d0c/4:3/w_2588,h_1941,c_limit/Conjunción%20Júpiter%20Luna%201247395141.jpg",
    creadoEn: "2026-04-15"
  },
  {
    id: 3,
    titulo: "Lluvia de Meteoros Perseidas",
    fechaHora: "2026-08-13T02:15",
    ubicacion: "Constanza, Valle Nuevo",
    lat: 18.8333,
    lng: -70.6833,
    duracion: "90 minutos",
    categoria: "Astronomía",
    condiciones: "Despejado",
    descripcion: "Se contabilizaron más de 25 meteoros brillantes cruzando de noreste a suroeste en cielo totalmente despejado.",
    foto: "https://revistamercado.do/wp-content/uploads/2026/08/Lluvia-de-meteoros-Perseidas-como-y-cuando-verla-en-Republica-Dominicana.webp",
    creadoEn: "2026-08-13"
  },
  {
    id: 4,
    titulo: "Bandada de aves migratorias al atardecer",
    fechaHora: "2026-03-10T18:10",
    ubicacion: "Humedales del Ozama, Santo Domingo",
    lat: 18.5200,
    lng: -69.8500,
    duracion: "20 minutos",
    categoria: "Aves",
    condiciones: "Despejado",
    descripcion: "Numeroso grupo volando en formación en V en dirección sur buscando refugio al caer la tarde.",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Rz-rNQFa9H5P1-iX_cGkMSqyVtK7LzbTEsI0ret6GDJWrWV-NN-YBbA&s=10",
    creadoEn: "2026-03-10"
  },
  {
    id: 5,
    titulo: "Vuelo de fragatas sobre la costa",
    fechaHora: "2026-07-04T16:40",
    ubicacion: "Bahía de Samaná",
    lat: 19.2056,
    lng: -69.3369,
    duracion: "35 minutos",
    categoria: "Aves",
    condiciones: "Nublado",
    descripcion: "Varias aves marinas planeando a gran altura aprovechando las corrientes térmicas costeras.",
    foto: "https://oceantoursmexico.com/wp-content/uploads/2024/12/OT-Featured-Blogpost-Image-5.jpg",
    creadoEn: "2026-07-04"
  },
  {
    id: 6,
    titulo: "Paso de Satélites Starlink",
    fechaHora: "2026-05-20T20:15",
    ubicacion: "Santiago de los Caballeros",
    lat: 19.4517,
    lng: -70.6970,
    duracion: "5 minutos",
    categoria: "Aeronave/Objeto artificial",
    condiciones: "Despejado",
    descripcion: "Tren de luces brillantes cruzando el cielo nocturno de oeste a este en fila indiana.",
    foto: "https://img.rtve.es/n/2089001",
    creadoEn: "2026-05-20"
  }
];

export default function App() {
  const [observaciones, setObservaciones] = useState(() => {
    const saved = localStorage.getItem("cielo_obs_20242493_v2");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) return parsed;
      } catch (e) {
        console.error(e);
      }
    }
    localStorage.setItem("cielo_obs_20242493_v2", JSON.stringify(OBSERVACIONES_INICIALES));
    return OBSERVACIONES_INICIALES;
  });

  const [vistaActiva, setVistaActiva] = useState("home"); 
  const [filtroCategoria, setFiltroCategoria] = useState("Todas");
  const [observacionSeleccionada, setObservacionSeleccionada] = useState(null);

  const [form, setForm] = useState({
    titulo: "",
    fechaHora: new Date().toISOString().slice(0, 16),
    ubicacion: "",
    lat: null,
    lng: null,
    duracion: "",
    categoria: "Astronomía",
    condiciones: "Despejado",
    descripcion: "",
    foto: ""
  });

  useEffect(() => {
    localStorage.setItem("cielo_obs_20242493_v2", JSON.stringify(observaciones));
  }, [observaciones]);

  const obtenerGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setForm({
            ...form,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            ubicacion: `GPS: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`
          });
          alert("¡Ubicación GPS capturada con éxito!");
        },
        () => {
          alert("No se pudo obtener el GPS. Puedes ingresar la ubicación como texto.");
        }
      );
    } else {
      alert("La geolocalización no está soportada en este dispositivo.");
    }
  };

  const handleFotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, foto: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titulo.trim() || !form.descripcion.trim()) {
      alert("Por favor completa al menos el título y la descripción.");
      return;
    }

    const nuevaObs = {
      id: Date.now(),
      ...form,
      creadoEn: new Date().toISOString().split("T")[0]
    };

    setObservaciones([nuevaObs, ...observaciones]);
    setForm({
      titulo: "",
      fechaHora: new Date().toISOString().slice(0, 16),
      ubicacion: "",
      lat: null,
      lng: null,
      duracion: "",
      categoria: "Astronomía",
      condiciones: "Despejado",
      descripcion: "",
      foto: ""
    });
    setVistaActiva("home");
  };

  const borrarTodo = () => {
    if (window.confirm("⚠️ ADVERTENCIA: ¿Estás seguro de borrar todas las observaciones guardadas en este dispositivo? Esta acción no se puede deshacer.")) {
      setObservaciones([]);
      localStorage.removeItem("cielo_obs_20242493_v2");
      alert("Dispositivo limpio y registros eliminados con éxito.");
    }
  };

  const observacionesFiltradas = observaciones.filter(obs => {
    if (filtroCategoria === "Todas") return true;
    return obs.categoria === filtroCategoria;
  });

  return (
    <div 
      className="min-h-screen text-slate-100 font-sans flex flex-col bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: `url('${IMAGEN_FONDO}')` }}
    >
      {/* Capa azul marino translúcida sobre la imagen de fondo para dar profundidad y legibilidad */}
      <div className="fixed inset-0 bg-gradient-to-b from-blue-950/85 via-slate-950/85 to-blue-950/90 pointer-events-none z-0" />

      {/* HEADER AZUL MARINO Y BLANCO */}
      <header className="bg-blue-950/80 backdrop-blur-md border-b border-blue-400/20 px-4 py-3.5 sticky top-0 z-50 shadow-lg">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div 
            onClick={() => setVistaActiva("home")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-md shadow-blue-500/30 border border-white/20 group-hover:scale-105 transition">
              <Telescope size={22} />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-wide text-white flex items-center gap-1.5">
                CieloObs RD <span className="text-[10px] bg-white/15 text-blue-100 border border-white/20 px-1.5 py-0.5 rounded">RD</span>
              </h1>
              <p className="text-[11px] text-blue-200/80">Mat: 20242493 • Yhadel López</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setVistaActiva("acerca")}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                vistaActiva === "acerca" 
                  ? "bg-white text-blue-950 shadow" 
                  : "bg-blue-900/60 text-white border border-blue-400/30 hover:bg-blue-800"
              }`}
            >
              <Info size={16} /> <span className="hidden sm:inline">Acerca de</span>
            </button>
            <button
              onClick={borrarTodo}
              title="Borrar Todo (Seguridad)"
              className="p-2 bg-red-950/70 hover:bg-red-800 text-red-200 border border-red-500/40 rounded-xl transition shadow cursor-pointer"
            >
              <ShieldAlert size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* CONTENIDO DINÁMICO */}
      <main className="relative z-10 flex-1 max-w-3xl w-full mx-auto p-4 pb-20">
        
        {/* VISTA PRINCIPAL: LISTADO */}
        {vistaActiva === "home" && (
          <div className="space-y-4">
            
            {/* Banner superior */}
            <div className="bg-blue-900/40 backdrop-blur-md border border-blue-400/25 p-4.5 rounded-2xl flex items-center justify-between shadow-lg">
              <div>
                <h2 className="font-bold text-sm text-white">Bitácora del Cielo Dominicano</h2>
                <p className="text-xs text-blue-200/80 mt-0.5">Registros offline seguros y organizados.</p>
              </div>
              <button
                onClick={() => setVistaActiva("nuevo")}
                className="bg-white hover:bg-blue-50 text-blue-950 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg transition cursor-pointer shrink-0"
              >
                <Plus size={16} className="text-blue-600" /> Nueva Observación
              </button>
            </div>

            {/* Filtros por categoría */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
              <Filter size={14} className="text-blue-300 shrink-0 ml-1" />
              {["Todas", "Fenómeno atmosférico", "Astronomía", "Aves", "Aeronave/Objeto artificial"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFiltroCategoria(cat)}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-semibold transition cursor-pointer ${
                    filtroCategoria === cat 
                      ? "bg-blue-500 text-white shadow-md shadow-blue-500/30 border border-blue-300/40" 
                      : "bg-blue-950/60 backdrop-blur-sm text-blue-100 border border-blue-400/20 hover:bg-blue-900/70"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Listado de Observaciones */}
            {observacionesFiltradas.length === 0 ? (
              <div className="text-center py-16 bg-blue-950/50 backdrop-blur-md rounded-2xl border border-dashed border-blue-400/30 p-6">
                <Sparkles className="mx-auto text-blue-300 mb-2" size={32} />
                <p className="text-blue-100 text-xs italic">No hay observaciones registradas con este filtro.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {observacionesFiltradas.map((obs) => (
                  <div
                    key={obs.id}
                    onClick={() => {
                      setObservacionSeleccionada(obs);
                      setVistaActiva("detalle");
                    }}
                    className="bg-blue-950/65 hover:bg-blue-900/75 backdrop-blur-md border border-blue-400/25 hover:border-blue-300/50 p-4 rounded-2xl transition cursor-pointer flex gap-4 items-center shadow-md"
                  >
                    {obs.foto ? (
                      <img src={obs.foto} alt="Miniatura" className="w-16 h-16 rounded-xl object-cover border border-white/20 shrink-0" />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-blue-900/70 flex items-center justify-center text-blue-200 border border-blue-400/25 shrink-0">
                        <Sparkles size={24} />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-sm text-white truncate">{obs.titulo}</h3>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-blue-500/25 text-blue-100 border border-blue-300/30 shrink-0 font-medium">
                          {obs.categoria}
                        </span>
                      </div>
                      <p className="text-xs text-slate-200 truncate mt-0.5">{obs.descripcion}</p>
                      <div className="flex items-center gap-3 mt-2 text-[11px] text-blue-200/80">
                        <span className="flex items-center gap-1"><Calendar size={12} className="text-blue-300" /> {obs.fechaHora.replace("T", " ")}</span>
                        {obs.ubicacion && <span className="flex items-center gap-1 truncate"><MapPin size={12} className="text-blue-300" /> {obs.ubicacion}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* VISTA: NUEVA OBSERVACIÓN */}
        {vistaActiva === "nuevo" && (
          <div className="space-y-4 bg-blue-950/75 backdrop-blur-md p-5 rounded-2xl border border-blue-400/25 shadow-xl">
            <div className="flex items-center justify-between border-b border-blue-400/20 pb-3">
              <h2 className="font-bold text-sm text-white flex items-center gap-2">
                <Plus size={18} className="text-blue-300" /> Registrar Observación del Cielo
              </h2>
              <button 
                onClick={() => setVistaActiva("home")}
                className="text-xs text-blue-200 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft size={14} /> Volver
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              <div>
                <label className="block text-blue-100 font-medium mb-1">Título de la Observación *</label>
                <input
                  type="text"
                  placeholder="Ej: Halo solar, Nube lenticular..."
                  value={form.titulo}
                  onChange={(e) => setForm({ ...form, titulo: e.target.value })}
                  className="w-full bg-slate-950/80 border border-blue-400/25 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-400"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-blue-100 font-medium mb-1">Fecha y Hora *</label>
                  <input
                    type="datetime-local"
                    value={form.fechaHora}
                    onChange={(e) => setForm({ ...form, fechaHora: e.target.value })}
                    className="w-full bg-slate-950/80 border border-blue-400/25 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-blue-100 font-medium mb-1">Categoría</label>
                  <select
                    value={form.categoria}
                    onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                    className="w-full bg-slate-950/80 border border-blue-400/25 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-400"
                  >
                    <option value="Fenómeno atmosférico">Fenómeno atmosférico</option>
                    <option value="Astronomía">Astronomía</option>
                    <option value="Aves">Aves</option>
                    <option value="Aeronave/Objeto artificial">Aeronave/Objeto artificial</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-blue-100 font-medium">Ubicación (GPS o Texto)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ej: Sector, Municipio, Provincia (RD)"
                    value={form.ubicacion}
                    onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
                    className="flex-1 bg-slate-950/80 border border-blue-400/25 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-400"
                  />
                  <button
                    type="button"
                    onClick={obtenerGPS}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-xl font-medium flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <MapPin size={14} /> Usar GPS
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-blue-100 font-medium mb-1">Duración estimada</label>
                  <input
                    type="text"
                    placeholder="Ej: 15 minutos"
                    value={form.duracion}
                    onChange={(e) => setForm({ ...form, duracion: e.target.value })}
                    className="w-full bg-slate-950/80 border border-blue-400/25 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-blue-100 font-medium mb-1">Condiciones del cielo</label>
                  <select
                    value={form.condiciones}
                    onChange={(e) => setForm({ ...form, condiciones: e.target.value })}
                    className="w-full bg-slate-950/80 border border-blue-400/25 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-400"
                  >
                    <option value="Despejado">Despejado</option>
                    <option value="Nublado">Nublado</option>
                    <option value="Bruma">Bruma</option>
                    <option value="Lluvia ligera">Lluvia ligera</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-blue-100 font-medium mb-1">Descripción detallada *</label>
                <textarea
                  rows="3"
                  placeholder="Qué se vio, dirección en el cielo (Norte/Sur...), altura..."
                  value={form.descripcion}
                  onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                  className="w-full bg-slate-950/80 border border-blue-400/25 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-400 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-blue-100 font-medium mb-1">Foto opcional (Dispositivo)</label>
                <label className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-slate-950/80 hover:bg-slate-900 border border-dashed border-blue-400/40 rounded-xl text-blue-100 font-medium cursor-pointer transition">
                  <Camera size={16} className="text-blue-300" />
                  <span>{form.foto ? "Foto cargada con éxito" : "Seleccionar imagen de galería"}</span>
                  <input type="file" accept="image/*" onChange={handleFotoUpload} className="hidden" />
                </label>
                {form.foto && (
                  <div className="mt-2 w-full h-32 rounded-xl overflow-hidden border border-blue-400/30">
                    <img src={form.foto} alt="Vista previa" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-white hover:bg-blue-50 text-blue-950 font-bold py-3 rounded-xl transition shadow-lg cursor-pointer text-sm"
              >
                Guardar Observación Offline
              </button>

            </form>
          </div>
        )}

        {/* VISTA: DETALLE DE OBSERVACIÓN */}
        {vistaActiva === "detalle" && observacionSeleccionada && (
          <div className="space-y-4 bg-blue-950/75 backdrop-blur-md p-5 rounded-2xl border border-blue-400/25 text-xs shadow-xl">
            <div className="flex items-center justify-between border-b border-blue-400/20 pb-3">
              <h2 className="font-bold text-sm text-white flex items-center gap-2">
                <Eye size={18} className="text-blue-300" /> Detalle de Observación
              </h2>
              <button 
                onClick={() => setVistaActiva("home")}
                className="text-xs text-blue-200 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft size={14} /> Volver
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-[10px] text-blue-100 font-semibold uppercase tracking-wider bg-blue-500/30 px-2.5 py-0.5 rounded-full border border-blue-300/30">{observacionSeleccionada.categoria}</span>
                <h3 className="text-base font-bold text-white mt-1.5">{observacionSeleccionada.titulo}</h3>
              </div>

              <div className="grid grid-cols-2 gap-2 text-slate-100 bg-slate-950/75 p-3.5 rounded-xl border border-blue-400/20">
                <p className="flex items-center gap-1.5"><Calendar size={14} className="text-blue-300" /> {observacionSeleccionada.fechaHora.replace("T", " ")}</p>
                <p className="flex items-center gap-1.5"><Clock size={14} className="text-blue-300" /> Duración: {observacionSeleccionada.duracion || "No especificada"}</p>
                <p className="flex items-center gap-1.5 col-span-2"><MapPin size={14} className="text-blue-300" /> Ubicación: {observacionSeleccionada.ubicacion || "No registrada"}</p>
                <p className="flex items-center gap-1.5 col-span-2"><CloudRain size={14} className="text-blue-300" /> Cielo: {observacionSeleccionada.condiciones}</p>
              </div>

              <div className="space-y-1">
                <h4 className="font-semibold text-blue-100">Descripción detallada:</h4>
                <p className="text-slate-100 bg-slate-950/75 p-3.5 rounded-xl border border-blue-400/20 leading-relaxed">
                  {observacionSeleccionada.descripcion}
                </p>
              </div>

              {observacionSeleccionada.foto && (
                <div className="space-y-1">
                  <h4 className="font-semibold text-blue-100">Evidencia Fotográfica:</h4>
                  <img src={observacionSeleccionada.foto} alt="Evidencia" className="w-full h-64 object-cover rounded-xl border border-blue-400/25 shadow-sm" />
                </div>
              )}

              <button
                onClick={() => {
                  if (window.confirm("¿Eliminar esta observación?")) {
                    setObservaciones(observaciones.filter(o => o.id !== observacionSeleccionada.id));
                    setVistaActiva("home");
                  }
                }}
                className="w-full bg-red-950/70 hover:bg-red-800 text-red-200 border border-red-500/40 py-2.5 rounded-xl font-medium transition flex items-center justify-center gap-1.5 mt-4 cursor-pointer"
              >
                <Trash2 size={16} /> Eliminar esta observación
              </button>
            </div>
          </div>
        )}

        {/* VISTA: ACERCA DE */}
        {vistaActiva === "acerca" && (
          <div className="space-y-4 bg-blue-950/75 backdrop-blur-md p-6 rounded-2xl border border-blue-400/25 text-center shadow-xl">
            <div className="flex justify-between items-center border-b border-blue-400/20 pb-3 mb-4">
              <h2 className="font-bold text-sm text-white flex items-center gap-2">
                <User size={18} className="text-blue-300" /> Acerca del Observador
              </h2>
              <button 
                onClick={() => setVistaActiva("home")}
                className="text-xs text-blue-200 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft size={14} /> Volver
              </button>
            </div>

            <div className="w-24 h-24 mx-auto rounded-full bg-blue-900 border-2 border-white/60 overflow-hidden flex items-center justify-center text-blue-200 shadow-xl mb-3">
              <img src="./perfil.jpeg" alt="Foto personal" className="w-full h-full object-cover" />
            </div>

            <h3 className="text-base font-bold text-white">Yhadel López</h3>
            <p className="text-xs text-blue-300 font-semibold">Matrícula: 20242493</p>
            <p className="text-xs text-slate-200">República Dominicana 🇩🇴</p>

            <div className="mt-6 bg-slate-950/75 p-4 rounded-xl border border-blue-400/20 italic text-blue-100 text-xs leading-relaxed">
              "Mirar hacia el cielo no es solo estudiar las estrellas, es recordarnos que la curiosidad científica es el motor que nos impulsa a entender nuestro lugar en el vasto universo."
            </div>

            <div className="pt-4 text-[11px] text-blue-200/70">
              CieloObs RD • Aplicación Móvil Offline de Observación Astronómica y Atmosférica.
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 bg-blue-950/85 backdrop-blur-md border-t border-blue-400/20 py-3 text-center text-[11px] text-blue-200/80 mt-auto">
        CieloObs RD (cielo_obs_20242493) • Desarrollado por Yhadel López (20242493)
      </footer>

    </div>
  );
}