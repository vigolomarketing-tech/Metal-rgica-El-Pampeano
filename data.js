// CONFIG — Metalúrgica El Pampeano (demo Vigolo Web Studio)
// Todo lo que cambia de un comercio a otro vive acá.
// Lo marcado "PENDIENTE CLIENTE" hay que confirmarlo con el dueño.

const CONFIG = {
  negocio: {
    nombre: "Metalúrgica El Pampeano",
    rubro: "Galpones, tinglados y silos",
    localidad: "Colonia Menonita, Guatraché, La Pampa",
    eslogan: "Galpones, tinglados y silos con calidad menonita",
    logo: "img/logo.webp",
  },

  contacto: {
    whatsapp: "5492923435042", // principal (el del WhatsApp Business)
    whatsapp2: "5492923429943",
    telefono: "2923 435042",
    telefono2: "2923 429943",
    email: "Metalurgicaelpampeano@gmail.com",
    instagram: "https://instagram.com/metalurgicaelpampeano",
    instagramUsuario: "@metalurgicaelpampeano",
    direccion: "Colonia Menonita, Remeco, zona rural (Guatraché), La Pampa",
    mapsEmbed: "https://www.google.com/maps?q=Colonia+Menonita+Guatrach%C3%A9+La+Pampa&output=embed",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Colonia+Menonita+Guatrach%C3%A9+La+Pampa",
    mensajeWhatsapp: "¡Hola! Vi la web de Metalúrgica El Pampeano y quería consultar...",
  },

  // 0 = domingo ... 6 = sábado
  horarios: {
    0: [],
    1: [["09:00", "20:00"]],
    2: [["08:00", "20:00"]],
    3: [["08:00", "20:00"]],
    4: [["08:00", "20:00"]],
    5: [["08:00", "20:00"]],
    6: [["08:00", "12:00"]],
  },

  // Clave del panel de administración (demo). PENDIENTE CLIENTE: cambiarla al entregar.
  admin: { clave: "pampeano" },

  categorias: ["Galpones y tinglados", "Silos", "Carros"],

  // precio: número (se muestra "$ 5.500.000") o null (se muestra "Consultá el precio")
  // PENDIENTE CLIENTE: confirmar precios (los tomé del catálogo de WhatsApp Business)
  productos: [
    {
      id: "galpones",
      categoria: "Galpones y tinglados",
      nombre: "Galpones a medida",
      descripcion: "Estructura reticulada, chapa de color o galvanizada. Desde 8x15 hasta 20x50 m, con portones y accesos según tu uso.",
      precio: null,
      etiqueta: "Financiación en cheques",
      foto: "img/galpon-aereo.webp",
      visible: true,
    },
    {
      id: "tinglados",
      categoria: "Galpones y tinglados",
      nombre: "Tinglados",
      descripcion: "Cubiertas livianas y resistentes para maquinaria, hacienda o eventos. Ejemplo: tinglado de 10x20 m instalado en Santa Isabel.",
      precio: null,
      etiqueta: "Instalación incluida",
      foto: "img/tinglado-santa-isabel.webp",
      visible: true,
    },
    {
      id: "silos-aereos",
      categoria: "Silos",
      nombre: "Silos aéreos de 10 a 150 Tn",
      descripcion: "Alta capacidad para guardar tus granos en perfectas condiciones. Hay silos de 60 Tn disponibles.",
      precio: null,
      etiqueta: "Disponibles",
      foto: "img/silos-60tn.webp",
      visible: true,
    },
    {
      id: "silos-autoconsumo",
      categoria: "Silos",
      nombre: "Silos autoconsumo 7 / 12 / 18 Tn",
      descripcion: "Con 20 bocas, escalera y techo cónico. Cheques de 0 a 120 días.",
      precio: 5500000,
      desde: true,
      etiqueta: "Entrega inmediata",
      foto: "img/silo-18tn.webp",
      visible: true,
    },
    {
      id: "silo-tolva",
      categoria: "Silos",
      nombre: "Silos con tolva de 20 Tn",
      descripcion: "Patas reforzadas, escalera y puerta de inspección. Entregamos uno en Coronel Dorrego.",
      precio: null,
      etiqueta: "A pedido",
      foto: "img/silo-20tn-dorrego.webp",
      visible: true,
    },
    {
      id: "carro-playo",
      categoria: "Carros",
      nombre: "Carro playo de 2 ejes (2x5 m)",
      descripcion: "Ideal para trasladar vehículos y maquinaria. Piso reforzado, rampas y entrega inmediata.",
      precio: 7200000,
      etiqueta: "Entrega inmediata",
      foto: "img/carro-playo.webp",
      visible: true,
    },
    {
      id: "carro-jaulin",
      categoria: "Carros",
      nombre: "Carro jaulín 2x4 m",
      descripcion: "Llantas R16, luces, cadena de seguridad y puerta guillotina. Financiación en cheques de 0 a 120 días.",
      precio: 10000000,
      etiqueta: "Financiación",
      foto: "img/carro-jaulin.webp",
      visible: true,
    },
  ],

  obras: [
    { id: "o1", titulo: "Galpón 20x50 m", lugar: "Labulaye, Córdoba", foto: "img/galpon-labulaye.webp", pos: "30% 50%" },
    { id: "o2", titulo: "Galpón 21x21 m", lugar: "Ministro Ramos Mexía", foto: "img/galpon-ramos-mexia.webp" },
    { id: "o3", titulo: "Galpón 15x30 m", lugar: "Mar Chiquita", foto: "img/galpon-mar-chiquita-interior.webp" },
    { id: "o4", titulo: "Galpón 20x50 m en chapa de color", lugar: "Quilmes, Buenos Aires", foto: "img/galpon-quilmes-interior.webp" },
    { id: "o5", titulo: "Tinglado 10x20 m", lugar: "Santa Isabel, La Pampa", foto: "img/tinglado-santa-isabel.webp" },
    { id: "o6", titulo: "Silo de 20 Tn", lugar: "Coronel Dorrego", foto: "img/silo-20tn-dorrego.webp" },
    { id: "o7", titulo: "Carro jaulín 2x4 m", lugar: "Viajó a Mendoza", foto: "img/carro-jaulin-hilux.webp" },
    { id: "o8", titulo: "Silos autoconsumo de 12 Tn", lugar: "Entregados a cliente", foto: "img/silos-12tn-grupo.webp" },
  ],

  localidades: [
    "Bolívar", "Guatraché", "Buta Ranquil", "Nueva Galia", "San Cayetano", "Labulaye",
    "Mar Chiquita", "Quilmes", "Mendoza", "Coronel Dorrego", "Santa Isabel", "Ministro Ramos Mexía",
  ],

  seo: {
    titulo: "Galpones, tinglados y silos en La Pampa | Metalúrgica El Pampeano",
    descripcion: "Fabricamos galpones, tinglados, silos y carros a medida en la Colonia Menonita de Guatraché, La Pampa. Entregas en todo el país y financiación en cheques.",
  },
};

// Mezcla CONFIG con lo que el dueño editó desde el panel (se guarda en el navegador en la demo).
function cargarConfig() {
  let o = {};
  try { o = JSON.parse(localStorage.getItem("pampeano_override") || "{}"); } catch (e) {}
  const c = JSON.parse(JSON.stringify(CONFIG));
  if (Array.isArray(o.productos)) c.productos = o.productos;
  if (Array.isArray(o.obras)) c.obras = o.obras;
  if (o.contacto) Object.assign(c.contacto, o.contacto);
  return c;
}
