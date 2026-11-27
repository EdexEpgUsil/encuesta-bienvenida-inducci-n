/**
 * questions.js
 * ------------------------------------------------------------------
 * Encuesta de Bienvenida — USIL Educación Ejecutiva (Escuela de Posgrado)
 *
 *   - COVER: portada · SECTIONS: bloques · QUESTIONS: preguntas en orden
 *   - FINAL: pantalla de despedida
 *   - type: "single" | "multi" | "ranking" | "text"
 *   - renderStyle (single/multi): "list" | "grid" | "dropdown" (buscable)
 *   - Campos de texto: optional: true (puede quedar vacío),
 *     multiline: true (caja de texto grande)
 *   - multi: anyNumber: true -> "Marca todas las que apliquen";
 *     exclusiveValue -> esa opción desmarca las demás
 *   - condition(answers) decide si la pregunta se muestra.
 *   - sheetLabel = nombre de la columna en Google Sheets. A la hoja se
 *     envía el TEXTO de la opción elegida (no el código interno).
 * ------------------------------------------------------------------
 */

/* ============================== PORTADA ============================== */

const COVER = {
  eyebrow: "EDUCACIÓN EJECUTIVA",
  title: "¡Te damos la bienvenida!",
  subtitle: "",
  description:
    "Queremos conocer de dónde vienes, cómo elegiste tu programa y qué esperas lograr al " +
    "cursarlo. Tus respuestas nos ayudarán a mejorar la experiencia de nuestros participantes " +
    "y a orientar nuestra oferta académica.",
  legal: "Completar esta encuesta te tomará aproximadamente 3 minutos.",
  cta: "Comenzar encuesta"
};

/* ============================== SECCIONES ============================== */

const SECTIONS = {
  datos:      { icon: "👋", label: "Tus datos" },
  programa:   { icon: "🎓", label: "Tu programa" },
  ubicacion:  { icon: "📍", label: "Dónde vives" },
  perfil:     { icon: "💼", label: "Tu perfil profesional" },
  eleccion:   { icon: "🧭", label: "Cómo elegiste tu programa" },
  metas:      { icon: "🚀", label: "Tus metas" }
};

/* ============================== LISTAS ============================== */

// Los 37 programas del portafolio de Educación Ejecutiva (orden alfabético).
// Para agregar o quitar uno, edita solo esta lista.
const PROGRAMAS = [
  "Aplicación de las Normas Internacionales de Información Financiera (NIIF)",
  "Calidad y Mejora Continua de Procesos",
  "Certificación Internacional en Liderazgo y Gestión de Equipos",
  "Ciberseguridad Defensiva y Ofensiva e IA Aplicada",
  "Ciencia y Formulación Cosmética: Maquillaje - Productos Capilares - Microbiología y Desarrollo de Empaques",
  "Coaching Personal y Organizacional",
  "Competencias Digitales e IA Aplicada para Educadores",
  "Contrataciones Públicas y Estrategia del Abastecimiento",
  "Corporate Compliance",
  "Customer Experience y Service Design",
  "Derecho Digital y Transformación Legal con IA",
  "Derecho Laboral Empresarial",
  "Diseño de Apps & Chatbots con IA",
  "Economía de la Salud y Gestión Presupuestal",
  "Gerencia de Ventas",
  "Gerencia y Crecimiento de Instituciones Educativas Privadas",
  "Gestión de Calidad y Operaciones Farmacéuticas",
  "Gestión de Clínicas",
  "Gestión de Costos, Presupuestos y Rentabilidad",
  "Gestión de Hoteles y Restaurantes",
  "Gestión de Indicadores en Recursos Humanos",
  "Gestión de Talento y Personas",
  "Gestión de Tesorería y Fuentes de Financiamiento",
  "Gestión Estratégica de la Sostenibilidad Empresarial",
  "Gestión Estratégica de Seguridad, Salud Ocupacional y Medio Ambiente (SSOMA)",
  "Gestión y Expansión de Franquicias",
  "Gestión y Planificación de MYPES",
  "Inteligencia Artificial Predictiva para Líderes de Negocio",
  "Lanzamiento y Comercialización de Productos Cosméticos",
  "Marketing Digital 4.0 & IA",
  "Marketing y Gestión Comercial",
  "Metodología de la Investigación",
  "Oficial de Datos Personales (ODP) y Protección de Datos",
  "Planeamiento Financiero y Control de Gestión",
  "Planeamiento Financiero y Control de Gestión - G2",
  "Protección al Consumidor y Gestión de Reclamos",
  "SEO, GEO, Google Ads y Social Media"
];

// Lima se divide en Lima Metropolitana y Lima Provincias (igual que en
// el formulario original). Si eligen Lima Metropolitana, aparece la
// pregunta de distrito.
const RESIDENCIA = [
  "Lima Metropolitana",
  "Lima Provincias",
  "Callao",
  "Amazonas",
  "Áncash",
  "Apurímac",
  "Arequipa",
  "Ayacucho",
  "Cajamarca",
  "Cusco",
  "Huancavelica",
  "Huánuco",
  "Ica",
  "Junín",
  "La Libertad",
  "Lambayeque",
  "Loreto",
  "Madre de Dios",
  "Moquegua",
  "Pasco",
  "Piura",
  "Puno",
  "San Martín",
  "Tacna",
  "Tumbes",
  "Ucayali",
  "Resido fuera del Perú"
];

// Los 43 distritos de la provincia de Lima (Lima Metropolitana).
const DISTRITOS_LIMA = [
  "Ancón", "Ate", "Barranco", "Breña", "Carabayllo", "Cercado de Lima",
  "Chaclacayo", "Chorrillos", "Cieneguilla", "Comas", "El Agustino",
  "Independencia", "Jesús María", "La Molina", "La Victoria", "Lince",
  "Los Olivos", "Lurigancho-Chosica", "Lurín", "Magdalena del Mar",
  "Miraflores", "Pachacámac", "Pucusana", "Pueblo Libre", "Puente Piedra",
  "Punta Hermosa", "Punta Negra", "Rímac", "San Bartolo", "San Borja",
  "San Isidro", "San Juan de Lurigancho", "San Juan de Miraflores",
  "San Luis", "San Martín de Porres", "San Miguel", "Santa Anita",
  "Santa María del Mar", "Santa Rosa", "Santiago de Surco", "Surquillo",
  "Villa El Salvador", "Villa María del Triunfo"
];

// Convierte una lista de textos en opciones { value, label }.
function toOptions(list) {
  return list.map((label) => ({
    value: label
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    label
  }));
}

/* ============================== PREGUNTAS ============================== */

const QUESTIONS = [

  /* ---------- Tus datos ---------- */
  {
    id: "q0",
    section: SECTIONS.datos,
    prompt: "¡Hola! ¿Cómo te llamas?",
    type: "text",
    fields: [
      { key: "nombres", label: "Nombres", placeholder: "Ej.: María Fernanda", sheetLabel: "Nombres" },
      { key: "apellidos", label: "Apellidos", placeholder: "Ej.: Quispe Rojas", sheetLabel: "Apellidos" }
    ]
  },

  /* ---------- Tu programa ---------- */
  {
    id: "q1",
    section: SECTIONS.programa,
    sheetLabel: "Programa matriculado",
    prompt: "¿En qué programa de Educación Ejecutiva estás matriculado(a)?",
    type: "single",
    renderStyle: "dropdown",
    placeholder: "Busca tu programa",
    options: toOptions(PROGRAMAS)
  },
  {
    id: "q2",
    section: SECTIONS.programa,
    sheetLabel: "Experiencia previa en Educación Ejecutiva USIL",
    prompt: "Antes de esta matrícula, ¿habías llevado algún curso o programa de Educación Ejecutiva en USIL?",
    type: "single",
    renderStyle: "list",
    options: [
      { value: "primera", label: "Es mi primera experiencia en Educación Ejecutiva USIL." },
      { value: "uno", label: "Sí, ya llevé un curso o programa." },
      { value: "dos-o-mas", label: "Sí, ya llevé dos o más cursos o programas." }
    ]
  },
  {
    id: "q3",
    section: SECTIONS.programa,
    sheetLabel: "Egresado(a) de pregrado USIL",
    prompt: "¿Eres egresado(a) de pregrado de USIL?",
    type: "single",
    renderStyle: "list",
    options: [
      { value: "usil", label: "Sí, soy egresado(a) de pregrado de USIL." },
      { value: "otra-universidad", label: "No, soy egresado(a) universitario(a) de otra institución." },
      { value: "instituto", label: "No, soy egresado(a) de un instituto." },
      { value: "sin-grado", label: "No tengo grado universitario ni técnico." }
    ]
  },

  /* ---------- Dónde vives ---------- */
  {
    id: "q4",
    section: SECTIONS.ubicacion,
    sheetLabel: "Lugar de residencia",
    prompt: "¿Dónde resides actualmente?",
    type: "single",
    renderStyle: "dropdown",
    placeholder: "Busca tu departamento",
    options: toOptions(RESIDENCIA)
  },
  {
    id: "q5",
    section: SECTIONS.ubicacion,
    sheetLabel: "Distrito (Lima Metropolitana)",
    prompt: "¿En qué distrito de Lima Metropolitana resides?",
    type: "single",
    renderStyle: "dropdown",
    placeholder: "Busca tu distrito",
    options: toOptions(DISTRITOS_LIMA),
    condition: (answers) => answers.q4 === "lima-metropolitana"
  },

  /* ---------- Tu perfil profesional ---------- */
  {
    id: "q6",
    section: SECTIONS.perfil,
    sheetLabel: "Años de experiencia profesional",
    prompt: "¿Cuántos años de experiencia profesional tienes?",
    type: "single",
    renderStyle: "list",
    options: [
      { value: "menos-3", label: "Menos de 3 años" },
      { value: "3-6", label: "Entre 3 y 6 años" },
      { value: "6-10", label: "Entre 6 y 10 años" },
      { value: "mas-10", label: "Más de 10 años" }
    ]
  },

  /* ---------- Cómo elegiste tu programa ---------- */
  // ⚠️ Revisar: el formulario original tenía estas opciones dentro de
  // un desplegable que no se veía en las capturas. Ajusta la lista.
  {
    id: "q7",
    section: SECTIONS.eleccion,
    sheetLabel: "Medios por los que se enteró",
    prompt: "¿Por qué medios te enteraste del programa en el que estás matriculado(a)?",
    type: "multi",
    renderStyle: "grid",
    min: 1,
    max: 2,
    hint: "Escoge los 2 principales",
    help: "Si te enteraste por un solo medio, marca solo ese.",
    options: [
      { value: "redes", label: "Redes sociales (Facebook, Instagram, TikTok)" },
      { value: "linkedin", label: "LinkedIn" },
      { value: "web", label: "Página web de USIL" },
      { value: "google", label: "Búsqueda en Google" },
      { value: "correo", label: "Correo electrónico de USIL" },
      { value: "asesor", label: "Asesor(a) de admisión de USIL" },
      { value: "recomendacion", label: "Recomendación de un amigo, familiar o colega" },
      { value: "trabajo", label: "Mi centro de trabajo" },
      { value: "otro", label: "Otro" }
    ]
  },
  {
    id: "q8",
    section: SECTIONS.eleccion,
    sheetLabel: "Factor decisivo para matricularse",
    prompt: "¿Qué factor influyó más en tu decisión de matricularte en este programa?",
    type: "single",
    renderStyle: "grid",
    options: [
      { value: "prestigio", label: "El prestigio de USIL" },
      { value: "contenido", label: "El contenido del programa" },
      { value: "docentes", label: "La plana docente" },
      { value: "modalidad", label: "La modalidad y los horarios" },
      { value: "precio", label: "El precio y las facilidades de pago" },
      { value: "duracion", label: "La duración del programa" },
      { value: "certificacion", label: "La certificación que obtendré" },
      { value: "recomendacion", label: "La recomendación de alguien" },
      { value: "otro", label: "Otro" }
    ]
  },

  /* ---------- Tus metas ---------- */
  {
    id: "q9",
    section: SECTIONS.metas,
    prompt: "Al finalizar el programa, ¿qué te gustaría haber aprendido o ser capaz de hacer?",
    help: "Cuéntanos con tus propias palabras. No hay respuestas correctas o incorrectas.",
    type: "text",
    fields: [
      {
        key: "meta",
        label: "Tu respuesta",
        placeholder: "Escribe aquí…",
        sheetLabel: "Lo que espera lograr al finalizar",
        multiline: true
      }
    ]
  }
];

/* ============================== PANTALLA FINAL ============================== */

const FINAL = {
  title: "¡Gracias, ya eres parte de USIL!",
  message:
    "Recibimos tus respuestas. Te deseamos una excelente experiencia en tu programa de " +
    "Educación Ejecutiva de la Escuela de Posgrado USIL."
};
