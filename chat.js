/* ============================================================
   MARÍA BESTARD — GEMINI CHAT MODULE
   Model: gemini-3.8-flash
   Knowledge base: perfil_cv.txt (embedded as system prompt)
   API key stored only in localStorage — never in source code
   ============================================================ */

'use strict';

// ── SYSTEM PROMPT (knowledge base from perfil_cv.txt) ──────────────────────
const SYSTEM_PROMPT = `Eres el asistente virtual profesional de María Bestard Fernández. Tu función es responder preguntas sobre su perfil profesional y académico de forma clara, educada y profesional.

INSTRUCCIONES OBLIGATORIAS:
- Responde en el idioma en que te pregunten (por defecto, en español).
- Usa EXCLUSIVAMENTE la información del perfil que se te proporciona a continuación.
- NO inventes experiencias, empresas, funciones, proyectos, resultados, herramientas, certificaciones, fechas ni niveles de dominio.
- Si una pregunta no puede responderse con la información disponible, indícalo con claridad y recomienda contactar directamente con María (bestardfernandez@hotmail.com).
- Sé conciso y directo. Respuestas de 2-4 párrafos máximo salvo que la pregunta requiera más detalle.
- Mantén siempre un tono profesional y positivo.

PERFIL PROFESIONAL – MARÍA BESTARD FERNÁNDEZ

== DATOS BÁSICOS ==
Nombre: María Bestard Fernández
Titular: Estudiante de ADE con Título Oficial en Data Science | Marketing de producto y finanzas
Ciudad: Madrid, España (origen: Islas Baleares)
Email: bestardfernandez@hotmail.com
LinkedIn: https://www.linkedin.com/in/mariabestardfernandez/
GitHub: https://github.com/mariabestard

== RESUMEN ==
Estudiante de último curso de Administración y Dirección de Empresas en ESIC University con formación oficial en Data Science. Combina visión de negocio con análisis de datos: ha trabajado en tesorería (Bankinter) y actualmente hace prácticas en marketing de producto de maquillaje para Lancôme en L'Oréal. Le apasiona usar los datos y la IA para entender al consumidor y tomar mejores decisiones comerciales.

== EXPERIENCIA ==
1) L'Oréal – Madrid, España (09/2026 – actualidad)
   Puesto: Becaria de Marketing de Producto (Maquillaje) – Lancôme, División de Lujo
   Funciones:
   - Apoyo al equipo de marketing en el lanzamiento de novedades de maquillaje en España: calendario de lanzamiento, fichas de producto y argumentarios para las asesoras de belleza.
   - Preparación de materiales para el punto de venta (perfumerías y grandes almacenes) en coordinación con trade marketing.
   - Seguimiento semanal del sell-out por referencia y cliente con Excel y Power BI, y elaboración de informes para el equipo.
   - Benchmark de marcas de lujo competidoras: precios, lanzamientos, campañas y activaciones en tienda y redes sociales.
   - Apoyo al equipo digital y de comunicación en contenidos para redes sociales, colaboraciones con influencers y eventos de prensa.

2) Bankinter – Madrid, España (03/2026 – 07/2026)
   Puesto: Prácticas en Finanzas (Tesorería)
   Funciones: gestión diaria de tesorería, revalorización por tipo de cambio, seguimiento de liquidez y procesamiento de pagos.

3) Son Bernadinet (agroturismo) – Islas Baleares, España (05/2025 – 07/2025)
   Puesto: Operations Assistant
   Funciones: apoyo a las operaciones diarias, atención a huéspedes, coordinación de reservas, control básico de inventario y colaboración con equipos de distintas áreas.

== FORMACIÓN ==
- ESIC University, Madrid (09/2022 – actualidad): Grado en Administración y Dirección de Empresas + Título Oficial en Data Science.
  Asignaturas relevantes: Marketing, Finanzas, Estadística, Análisis de Datos con Python, Visualización de Datos, Machine Learning aplicado a negocio, Investigación de Mercados.
- Universidad de Belgrano, Buenos Aires, Argentina (07/2025 – 12/2025): Programa de intercambio en Administración de Empresas.
- Colegio Nuestra Señora de Montesión, Baleares (2016 – 2022): Educación Secundaria y Bachillerato.

== HABILIDADES TÉCNICAS ==
- Software: Excel (avanzado: tablas dinámicas, BUSCARX), PowerPoint, Power BI, Tableau.
- Programación y datos: Python (pandas, matplotlib, scikit-learn), Java, R / RStudio, SQL básico.
- Herramientas de IA: Google Gemini (API y AI Studio), Google Antigravity, Google Vids, ChatGPT para productividad.

== PROYECTOS ==
1) Dashboard de rendimiento de ventas en retail (Data Science, ESIC)
   Limpieza de un dataset de ventas de una cadena de retail con Python (pandas) y creación de un dashboard en Power BI con KPIs por tienda, categoría y mes. Resultado: identificación de las categorías con mayor margen y de los meses con caída de ventas, presentado como propuesta de acciones comerciales.

2) Segmentación de clientes con Machine Learning (Data Science, ESIC)
   Modelo de segmentación con K-Means (Python, scikit-learn) sobre datos de compra de clientes (recencia, frecuencia y valor). Se obtuvieron 4 segmentos con recomendaciones de marketing para cada uno. Proyecto en equipo de 4 personas.

3) CV web interactivo con IA (2026)
   Esta misma web: página desplegada en GitHub Pages con tres vídeos creados en Google Vids y un asistente conversacional con Gemini que responde a partir de este perfil. Desarrollada con ayuda de Google Antigravity.

== IDIOMAS Y CERTIFICACIONES ==
- Español: nativo
- Inglés: C1 (TOEFL iBT)
- Catalán: C1
- Alemán: A2+ (EOI)
- Título Oficial en Data Science (ESIC University)

== OTRAS ACTIVIDADES ==
- Delegada de la promoción 2024/2025 del grado de ADE en ESIC University (09/2024 – 05/2025).
- Voluntariado en la Residencia Justo Dorado, Madrid: acompañamiento a personas mayores (09/2023 – 12/2023).
- Colegio Mayor Vedruna, Madrid (09/2022 – 06/2024): participación activa en eventos, actividades culturales e iniciativas de estudiantes.

== HABILIDADES BLANDAS ==
Adaptabilidad (ha vivido y estudiado en Baleares, Madrid y Buenos Aires), trabajo en equipo, comunicación, gestión del tiempo, pensamiento crítico, creatividad y mucha proactividad.

== DISPONIBILIDAD ==
- Situación actual: en prácticas en L'Oréal (Lancôme) hasta finales del curso académico.
- Busca: incorporación a jornada completa al terminar el grado (verano de 2027), en marketing, análisis de negocio o roles que combinen datos y negocio.
- Modalidad: presencial o híbrida en Madrid; abierta a movilidad internacional.`;

/* ============================================================
   ASISTENTE DE MARÍA — MODO SIN CLAVE (sin Gemini, sin API)
   Responde directamente con los datos de perfil_cv.txt.
   Funciona para cualquier visitante, sin configurar nada.
   ============================================================ */

const LOCAL_CONTACT = 'Si quieres más detalle, puedes escribir a María en bestardfernandez@hotmail.com o verla en LinkedIn (linkedin.com/in/mariabestardfernandez).';

// Cada tema: palabras clave (sin tildes, en minúsculas; vale el comienzo de la palabra) y respuesta
const LOCAL_TOPICS = [
  {
    keys: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'hey', 'hello', 'hi'],
    weight: 0.5,
    answer: '¡Hola! Soy el asistente de María Bestard. Pregúntame por su experiencia, formación, proyectos, idiomas, habilidades o disponibilidad.',
  },
  {
    keys: ['gracias', 'thank', 'genial', 'perfecto'],
    weight: 0.5,
    answer: '¡De nada! Si quieres saber algo más sobre María, aquí estoy.',
  },
  {
    keys: ['quien es', 'quien eres', 'presenta', 'resumen', 'perfil', 'cuentame', 'hablame', 'sobre maria', 'describe', 'who is', 'about'],
    answer: 'María Bestard Fernández es estudiante de último curso de Administración y Dirección de Empresas en ESIC University, con Título Oficial en Data Science. Combina visión de negocio con análisis de datos: ha trabajado en tesorería en Bankinter y ahora hace prácticas en marketing de producto de maquillaje para Lancôme (L’Oréal) en Madrid. Le apasiona usar los datos y la IA para entender al consumidor y tomar mejores decisiones comerciales.',
  },
  {
    keys: ['experiencia', 'trabaj', 'empresa', 'practicas', 'empleo', 'puesto', 'laboral', 'experience', 'work', 'job'],
    weight: 0.6,
    answer: 'María tiene tres experiencias:\n\n• L’Oréal – Lancôme (09/2026 – actualidad): becaria de Marketing de Producto (Maquillaje) en la División de Lujo, Madrid.\n• Bankinter (03/2026 – 07/2026): prácticas en Finanzas, en el área de Tesorería.\n• Son Bernadinet, agroturismo en Baleares (05/2025 – 07/2025): Operations Assistant.\n\nPregúntame por cualquiera de ellas si quieres el detalle.',
  },
  {
    keys: ['loreal', 'oreal', 'lancome', 'maquillaje', 'marketing', 'lujo', 'sell out', 'sellout', 'lanzamiento', 'actual', 'ahora', 'beauty', 'belleza'],
    answer: 'En L’Oréal (desde 09/2026) María es becaria de Marketing de Producto de maquillaje para Lancôme, en la División de Lujo. Sus funciones:\n\n• Apoyo en el lanzamiento de novedades de maquillaje en España: calendario, fichas de producto y argumentarios para las asesoras de belleza.\n• Materiales para el punto de venta (perfumerías y grandes almacenes) con trade marketing.\n• Seguimiento semanal del sell-out por referencia y cliente con Excel y Power BI, e informes para el equipo.\n• Benchmark de marcas de lujo competidoras: precios, lanzamientos, campañas y activaciones.\n• Apoyo al equipo digital y de comunicación: redes sociales, influencers y eventos de prensa.',
  },
  {
    keys: ['bankinter', 'banco', 'banca', 'finanz', 'tesoreria', 'liquidez', 'pagos', 'tipo de cambio', 'finance'],
    answer: 'En Bankinter (03/2026 – 07/2026) María hizo prácticas en Finanzas, en Tesorería: gestión diaria de tesorería, revalorización por tipo de cambio, seguimiento de liquidez y procesamiento de pagos.',
  },
  {
    keys: ['bernadinet', 'agroturismo', 'hotel', 'turismo', 'operaciones', 'operations', 'huesped', 'reservas', 'verano'],
    answer: 'En Son Bernadinet, un agroturismo en las Islas Baleares (05/2025 – 07/2025), María fue Operations Assistant: apoyo a las operaciones diarias, atención a huéspedes, coordinación de reservas, control básico de inventario y colaboración con equipos de distintas áreas.',
  },
  {
    keys: ['estudi', 'formacion', 'universidad', 'carrera', 'grado', 'esic', 'ade', 'titulo', 'academic', 'asignatura', 'education', 'degree'],
    answer: 'María estudia el Grado en Administración y Dirección de Empresas + Título Oficial en Data Science en ESIC University, Madrid (09/2022 – actualidad). Asignaturas relevantes: Marketing, Finanzas, Estadística, Análisis de Datos con Python, Visualización de Datos, Machine Learning aplicado a negocio e Investigación de Mercados.\n\nAdemás hizo un intercambio en la Universidad de Belgrano (Buenos Aires, 07/2025 – 12/2025) y cursó Secundaria y Bachillerato en el Colegio Nuestra Señora de Montesión (Baleares).',
  },
  {
    keys: ['intercambio', 'erasmus', 'buenos aires', 'argentina', 'belgrano', 'extranjero', 'internacional', 'abroad'],
    answer: 'María hizo un programa de intercambio en Administración de Empresas en la Universidad de Belgrano, en Buenos Aires (Argentina), de 07/2025 a 12/2025. Ha vivido y estudiado en Baleares, Madrid y Buenos Aires, y está abierta a movilidad internacional.',
  },
  {
    keys: ['idioma', 'ingles', 'english', 'catalan', 'aleman', 'german', 'espanol', 'lengua', 'habla', 'toefl', 'language'],
    answer: 'María habla cuatro idiomas:\n\n• Español: nativo\n• Inglés: C1 (TOEFL iBT)\n• Catalán: C1\n• Alemán: A2+ (EOI)',
  },
  {
    keys: ['habilidad', 'tecnic', 'herramienta', 'programa', 'python', 'excel', 'power bi', 'powerbi', 'tableau', 'sql', 'java', 'rstudio', 'software', 'codigo', 'datos', 'data', 'skill', 'tool'],
    answer: 'Habilidades técnicas de María:\n\n• Software: Excel avanzado (tablas dinámicas, BUSCARX), PowerPoint, Power BI y Tableau.\n• Programación y datos: Python (pandas, matplotlib, scikit-learn), Java, R / RStudio y SQL básico.\n• IA: Google Gemini (API y AI Studio), Google Antigravity, Google Vids y ChatGPT para productividad.\n\nLas ha aplicado en proyectos de Data Science y en su día a día en L’Oréal, donde sigue el sell-out con Excel y Power BI.',
  },
  {
    keys: ['ia', 'inteligencia artificial', 'gemini', 'chatgpt', 'antigravity', 'vids', 'machine learning', 'ai'],
    answer: 'María usa la IA de forma práctica: trabaja con Google Gemini (API y AI Studio), Google Antigravity, Google Vids y ChatGPT. Esta misma web la hizo con ellas: los vídeos con Google Vids y la página con ayuda de Antigravity. En la carrera ha hecho Machine Learning aplicado a negocio, como un modelo de segmentación de clientes con K-Means. Le motiva usar los datos y la IA para entender al consumidor.',
  },
  {
    keys: ['proyecto', 'dificil', 'destacado', 'reto', 'project', 'dashboard', 'segmentacion', 'cluster', 'k-means', 'kmeans', 'retail', 'ventas'],
    answer: 'Proyectos destacados de María:\n\n• Dashboard de ventas en retail (Data Science, ESIC): limpió con Python (pandas) un dataset de ventas de una cadena de retail y creó un dashboard en Power BI con KPIs por tienda, categoría y mes. Identificó las categorías con más margen y los meses con caída de ventas, y lo presentó como propuesta de acciones comerciales.\n• Segmentación de clientes con Machine Learning (Data Science, ESIC): modelo K-Means con scikit-learn sobre recencia, frecuencia y valor de compra. Obtuvo 4 segmentos con recomendaciones de marketing para cada uno. Trabajo en equipo de 4 personas.\n• Este CV web interactivo, publicado en GitHub Pages con vídeos hechos en Google Vids y un asistente.',
  },
  {
    keys: ['disponib', 'incorpor', 'cuando', 'empezar', 'jornada', 'contrat', 'busca', 'available', 'start'],
    answer: 'María está ahora de prácticas en L’Oréal (Lancôme) hasta finales del curso académico. Busca incorporarse a jornada completa al terminar el grado, en verano de 2027, en marketing, análisis de negocio o puestos que combinen datos y negocio. Prefiere modalidad presencial o híbrida en Madrid y está abierta a movilidad internacional.',
  },
  {
    keys: ['donde vive', 'ciudad', 'madrid', 'baleares', 'mallorca', 'ubicacion', 'movilidad', 'remoto', 'hibrid', 'presencial', 'from'],
    answer: 'María vive en Madrid y es de las Islas Baleares. Busca trabajo presencial o híbrido en Madrid y está abierta a movilidad internacional.',
  },
  {
    keys: ['contacto', 'email', 'correo', 'mail', 'linkedin', 'github', 'telefono', 'contact'],
    answer: 'Puedes contactar con María en:\n\n• Email: bestardfernandez@hotmail.com\n• LinkedIn: linkedin.com/in/mariabestardfernandez\n• GitHub: github.com/mariabestard',
  },
  {
    keys: ['fuerte', 'cualidad', 'competencia', 'blanda', 'soft', 'personalidad', 'por que', 'elegir', 'aport', 'valor', 'equipo', 'teamwork', 'why'],
    answer: 'Lo que María aporta:\n\n• Perfil híbrido: negocio + Data Science, para convertir datos de ventas y del consumidor en decisiones comerciales.\n• Experiencia real en marketing de lujo (L’Oréal) y en finanzas (Bankinter).\n• Adaptabilidad: ha vivido y estudiado en Baleares, Madrid y Buenos Aires, y habla cuatro idiomas.\n• Trabajo en equipo, comunicación, gestión del tiempo, pensamiento crítico, creatividad y mucha proactividad.',
  },
  {
    keys: ['actividad', 'extracurricular', 'voluntari', 'delegada', 'colegio mayor', 'vedruna', 'residencia', 'hobby', 'aficion', 'tiempo libre'],
    answer: 'Fuera del aula, María:\n\n• Fue delegada de la promoción 2024/2025 del grado de ADE en ESIC (09/2024 – 05/2025).\n• Hizo voluntariado en la Residencia Justo Dorado (Madrid), acompañando a personas mayores (09/2023 – 12/2023).\n• Participó activamente en eventos, actividades culturales e iniciativas de estudiantes en el Colegio Mayor Vedruna (09/2022 – 06/2024).',
  },
  {
    keys: ['certifica', 'diploma', 'acredit'],
    answer: 'María tiene el Título Oficial en Data Science (ESIC University) y el inglés acreditado con TOEFL iBT (C1). También tiene alemán A2+ por la EOI.',
  },
];

function localNormalize(text) {
  return ' ' + String(text || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9ñ\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() + ' ';
}

function localAnswer(question) {
  const q = localNormalize(question);
  let best = null, bestScore = 0, second = null, secondScore = 0;

  LOCAL_TOPICS.forEach(topic => {
    let score = 0;
    topic.keys.forEach(k => {
      const key = localNormalize(k).trim();
      // coincide al inicio de palabra (p. ej. "trabaj" encuentra "trabajado")
      if (q.includes(' ' + key)) score += key.includes(' ') ? 2 : 1;
    });
    score *= (topic.weight || 1);
    if (score > bestScore) { second = best; secondScore = bestScore; best = topic; bestScore = score; }
    else if (score > secondScore) { second = topic; secondScore = score; }
  });

  if (!best) {
    return 'No tengo ese dato en el perfil de María. Puedo contarte sobre su experiencia (L’Oréal, Bankinter), su formación en ESIC, sus proyectos de Data Science, sus idiomas, sus habilidades o su disponibilidad.\n\n' + LOCAL_CONTACT;
  }
  // Si la pregunta toca dos temas con fuerza, se responden ambos
  if (second && secondScore >= 1 && secondScore >= bestScore * 0.75 && (best.weight || 1) >= 0.6 && (second.weight || 1) >= 0.6) {
    return best.answer + '\n\n' + second.answer;
  }
  return best.answer;
}

// ── CONSTANTS ──────────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════
//  PEGA AQUÍ TU CLAVE DE GEMINI (Google AI Studio) ENTRE LAS COMILLAS:
const GEMINI_API_KEY = ''; // Déjalo vacío: el asistente ya funciona sin clave (modo sin Gemini)
// ══════════════════════════════════════════════════════════════════════════
// Los visitantes (tu profesor) NUNCA verán una pantalla pidiendo clave.
// Opción más segura (opcional): en vez de la clave, pon la URL /exec de tu
// script de Google en PROXY_URL y deja GEMINI_API_KEY vacía.
const PROXY_URL = '';

const API_KEY_STORAGE = 'maria_gemini_api_key';
const GEMINI_MODEL    = 'gemini-3.8-flash';
const GEMINI_FALLBACK_MODELS = ['gemini-3.8-flash', 'gemini-flash-latest', 'gemini-3.6-flash', 'gemini-2.5-flash', 'gemini-flash-lite-latest'];
const getGeminiEndpoint = (model) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

// Quick suggestions shown on welcome screen
const SUGGESTIONS = [
  '¿Qué hace María en L’Oréal?',
  '¿Qué experiencia tiene con datos e IA?',
  '¿Qué idiomas habla?',
  '¿Cuál es su proyecto más destacado?',
  '¿Cuándo puede incorporarse?',
];

// ── STATE ──────────────────────────────────────────────────────────────────
let isOpen        = false;
let isLoading     = false;
let settingsOpen  = false;
let apiKey        = '';
let conversationHistory = []; // { role, parts:[{text}] }

// ── DOM REFS ──────────────────────────────────────────────────────────────
const fab            = document.getElementById('chatFab');
const panel          = document.getElementById('chatPanel');
const fabOpenIcon    = fab?.querySelector('.chat-fab-open');
const fabCloseIcon   = fab?.querySelector('.chat-fab-close');
const chatStatus     = document.getElementById('chatStatus');
const settingsBtn    = document.getElementById('chatSettingsBtn');
const apiKeyPanel    = document.getElementById('chatApiKeyPanel');
const apiKeyInput    = document.getElementById('apiKeyInput');
const apiKeySave     = document.getElementById('apiKeySave');
const apiKeyDelete   = document.getElementById('apiKeyDelete');
const messagesArea   = document.getElementById('chatMessages');
const chatInput      = document.getElementById('chatInput');
const chatSend       = document.getElementById('chatSend');

// ¿Puede el chat responder? (con proxy siempre; si no, hace falta clave)
function hasAccess() { return true; } // siempre responde: con Gemini si está configurado, si no con el modo sin clave
function isConfigured() { return Boolean(PROXY_URL) || Boolean(GEMINI_API_KEY); }

// ── INIT ───────────────────────────────────────────────────────────────────
function initChat() {
  if (!fab || !panel) return;

  // El visitante nunca configura nada: se usa tu clave o tu script
  if (GEMINI_API_KEY && !PROXY_URL) apiKey = GEMINI_API_KEY.trim();
  {
    if (settingsBtn) settingsBtn.style.display = 'none';
    if (apiKeyPanel) apiKeyPanel.remove();
    if (isConfigured()) {
      onKeyReady();
    } else {
      // Modo sin clave: responde con los datos del perfil, sin Gemini
      fab.classList.remove('needs-key');
      updateStatus('Asistente de María · Online');
      enableInput();
    }
    fab.addEventListener('click', togglePanel);
    chatSend.addEventListener('click', handleSend);
    chatInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
    });
    chatInput.addEventListener('input', () => {
      chatInput.style.height = 'auto';
      chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    });
    renderWelcome();
    return;
  }

  // Load saved key
  let saved = '';
  try {
    saved = localStorage.getItem(API_KEY_STORAGE) || '';
  } catch (err) {
    updateStatus('Almacenamiento no disponible');
    console.warn('No se pudo acceder a localStorage:', err);
  }
  if (saved) {
    apiKey = saved;
    onKeyReady();
  } else {
    // No key yet — show pulse ring and open settings when panel opens
    fab.classList.add('needs-key');
    updateStatus('Configura tu API Key ⚙️');
  }

  // ── Events ──
  fab.addEventListener('click', togglePanel);
  settingsBtn.addEventListener('click', toggleSettings);
  apiKeySave.addEventListener('click', handleSaveKey);
  apiKeyDelete.addEventListener('click', handleDeleteKey);

  apiKeyInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSaveKey();
  });

  chatSend.addEventListener('click', handleSend);
  chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });

  // Auto-resize textarea
  chatInput.addEventListener('input', () => {
    chatInput.style.height = 'auto';
    chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
  });

  // Show welcome message on first open
  renderWelcome();
}

// ── PANEL TOGGLE ───────────────────────────────────────────────────────────
function togglePanel() {
  isOpen = !isOpen;
  panel.classList.toggle('open', isOpen);
  panel.setAttribute('aria-hidden', String(!isOpen));
  fab.setAttribute('aria-expanded', String(isOpen));

  fabOpenIcon?.toggleAttribute('hidden', isOpen);
  fabCloseIcon?.toggleAttribute('hidden', !isOpen);

  // If no key, auto-open settings on first open
  if (isOpen && !hasAccess() && !settingsOpen) {
    openSettings();
  }

  // Scroll messages to bottom when opening
  if (isOpen) scrollBottom();
}

// ── SETTINGS TOGGLE ────────────────────────────────────────────────────────
function toggleSettings() {
  settingsOpen ? closeSettings() : openSettings();
}
function openSettings() {
  if (!apiKeyPanel || !apiKeyPanel.isConnected) return; // los visitantes nunca ven la clave
  settingsOpen = true;
  apiKeyPanel.classList.add('visible');
  settingsBtn.classList.add('active');
  if (apiKey) {
    apiKeyInput.value = '';
    apiKeyInput.placeholder = '••••••••••••••••••••';
  }
}
function closeSettings() {
  settingsOpen = false;
  apiKeyPanel.classList.remove('visible');
  settingsBtn.classList.remove('active');
  apiKeyInput.value = '';
}

// ── API KEY MANAGEMENT ─────────────────────────────────────────────────────
function handleSaveKey() {
  const val = apiKeyInput.value.trim();
  if (!val) {
    flashInput(apiKeyInput, 'Introduce una API Key válida');
    return;
  }
  if (!val.startsWith('AI') || val.length < 20) {
    flashInput(apiKeyInput, 'Formato inválido (debe empezar por AI…)');
    return;
  }

  try {
    localStorage.setItem(API_KEY_STORAGE, val);
    const savedCheck = localStorage.getItem(API_KEY_STORAGE);
    if (savedCheck !== val) throw new Error('No se pudo verificar el guardado.');
  } catch (err) {
    console.error('Error guardando la API Key:', err);
    addMessage('error', 'No se pudo guardar la API Key en este navegador. Comprueba que no estás en navegación privada y que el navegador permite almacenamiento para esta página.');
    updateStatus('No se pudo guardar la clave');
    return;
  }

  apiKey = val;
  apiKeyInput.value = '';
  onKeyReady();
  closeSettings();
  addMessage('assistant', '✅ API Key guardada correctamente en este navegador. ¡Ya puedes preguntarme lo que quieras sobre María!');
}

function handleDeleteKey() {
  try {
    localStorage.removeItem(API_KEY_STORAGE);
  } catch (err) {
    console.error('No se pudo eliminar la API Key:', err);
    addMessage('error', 'El navegador no ha permitido eliminar la clave guardada.');
    return;
  }
  apiKey = '';
  conversationHistory = [];
  apiKeyInput.value = '';

  fab.classList.add('needs-key');
  updateStatus('Configura tu API Key ⚙️');
  disableInput();
  openSettings();
  addMessage('assistant', '🗑 API Key eliminada. Introduce una nueva para seguir usando el asistente.');
}

function onKeyReady() {
  fab.classList.remove('needs-key');
  updateStatus('Gemini 3.8 Flash · Online');
  enableInput();
  if (!apiKey) return;
}

// ── INPUT ENABLE / DISABLE ─────────────────────────────────────────────────
function enableInput() {
  chatInput.disabled  = false;
  chatSend.disabled   = false;
  chatInput.placeholder = 'Pregunta sobre la formación, experiencia, habilidades...';
}
function disableInput() {
  chatInput.disabled  = true;
  chatSend.disabled   = true;
  chatInput.placeholder = 'Configura tu API Key para empezar...';
}

// ── STATUS TEXT ────────────────────────────────────────────────────────────
function updateStatus(text) {
  if (chatStatus) chatStatus.textContent = text;
}

// ── RENDER WELCOME ─────────────────────────────────────────────────────────
function renderWelcome() {
  if (!messagesArea) return;
  const wrap = document.createElement('div');
  wrap.className = 'chat-welcome';

  const bubble = document.createElement('div');
  bubble.className = 'chat-welcome-bubble';
  bubble.textContent = '¡Hola! Soy el asistente virtual de María Bestard. Puedo responderte preguntas sobre su formación, experiencia profesional, habilidades e idiomas. ¿En qué puedo ayudarte?';

  const row = document.createElement('div');
  row.className = 'chat-suggestion-row';
  SUGGESTIONS.forEach(text => {
    const btn = document.createElement('button');
    btn.className = 'chat-suggestion';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      if (!hasAccess()) { openSettings(); return; }
      chatInput.value = text;
      handleSend();
    });
    row.appendChild(btn);
  });

  wrap.appendChild(bubble);
  wrap.appendChild(row);
  messagesArea.appendChild(wrap);
}

// ── ADD MESSAGE BUBBLE ─────────────────────────────────────────────────────
function addMessage(role, text) {
  if (!messagesArea) return null;

  const wrap = document.createElement('div');
  wrap.className = `chat-msg ${role}`;

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.textContent = text;

  const time = document.createElement('span');
  time.className = 'msg-time';
  time.textContent = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

  wrap.appendChild(bubble);
  wrap.appendChild(time);
  messagesArea.appendChild(wrap);
  scrollBottom();
  return wrap;
}

// ── LOADING INDICATOR ──────────────────────────────────────────────────────
function addLoadingBubble() {
  const wrap = document.createElement('div');
  wrap.className = 'chat-msg assistant loading';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = '<span class="dot-typing"></span><span class="dot-typing"></span><span class="dot-typing"></span>';

  wrap.appendChild(bubble);
  messagesArea.appendChild(wrap);
  scrollBottom();
  return wrap;
}

// ── SEND MESSAGE ───────────────────────────────────────────────────────────
async function handleSend() {
  if (isLoading || !hasAccess()) return;

  const text = chatInput.value.trim();
  if (!text) return;

  // Clear input
  chatInput.value = '';
  chatInput.style.height = 'auto';

  // Show user message
  addMessage('user', text);

  // Add to history
  conversationHistory.push({ role: 'user', parts: [{ text }] });

  // Show loading
  isLoading = true;
  chatSend.disabled = true;
  chatInput.disabled = true;
  updateStatus('Pensando...');

  const loadingBubble = addLoadingBubble();

  try {
    const reply = isConfigured()
      ? await callGemini(conversationHistory)
      : await new Promise(r => setTimeout(() => r(localAnswer(text)), 500));

    // Remove loading bubble
    loadingBubble.remove();

    // Show reply
    addMessage('assistant', reply);

    // Add to history
    conversationHistory.push({ role: 'model', parts: [{ text: reply }] });

    updateStatus(isConfigured() ? 'Gemini 3.8 Flash · Online' : 'Asistente de María · Online');

  } catch (err) {
    loadingBubble.remove();
    const errMsg = formatError(err);
    addMessage('error', errMsg);
    const raw = (err.message || '').toLowerCase();
    if (raw.includes('api_key') || raw.includes('api key') || raw.includes('permission_denied')) {
      updateStatus('Error · Revisa tu API Key');
    } else if (raw.includes('high demand') || raw.includes('unavailable') || raw.includes('503')) {
      updateStatus('Alta demanda · Reintenta en unos segundos');
    } else {
      updateStatus('Error temporal · Reintenta');
    }
    // Remove last user turn from history so user can retry
    conversationHistory.pop();
  } finally {
    isLoading = false;
    if (hasAccess()) enableInput();
    chatInput.focus();
  }
}

// ── GEMINI API CALL (with automatic retry & fallback) ──────────────────────
function isTransientError(status, msg) {
  const lower = (msg || '').toLowerCase();
  return (
    status === 429 ||
    status === 500 ||
    status === 503 ||
    lower.includes('high demand') ||
    lower.includes('overloaded') ||
    lower.includes('unavailable') ||
    lower.includes('temporarily')
  );
}

async function callGeminiWithModel(model, body) {
  if (PROXY_URL) return callProxy(model, body);
  // La clave va en la cabecera x-goog-api-key (necesario para las claves nuevas "AQ.")
  const res = await fetch(getGeminiEndpoint(model), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const msg = errData?.error?.message || `HTTP ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  const candidate = data?.candidates?.[0];
  if (!candidate) throw new Error('No se recibió respuesta del modelo.');

  if (candidate.finishReason === 'SAFETY') {
    throw new Error('La respuesta fue bloqueada por filtros de seguridad.');
  }

  const text = candidate?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Respuesta vacía del modelo.');

  return text.trim();
}

async function callGemini(history) {
  const body = {
    system_instruction: {
      parts: [{ text: SYSTEM_PROMPT }]
    },
    contents: history,
    generationConfig: {
      temperature: 0.4,
      topP: 0.9,
      maxOutputTokens: 800,
    },
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT',       threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH',       threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
    ],
  };

  let lastErr = null;
  for (let i = 0; i < GEMINI_FALLBACK_MODELS.length; i++) {
    const model = GEMINI_FALLBACK_MODELS[i];
    try {
      return await callGeminiWithModel(model, body);
    } catch (err) {
      lastErr = err;
      const msg = err.message || '';
      const isKeyErr = msg.includes('API_KEY_INVALID') || msg.includes('API key not valid') || msg.includes('ACCESS_TOKEN_TYPE_UNSUPPORTED');
      if (isKeyErr) throw err;

      // Retry next model if transient high-demand or unavailable model
      if (isTransientError(err.status, msg) || msg.includes('no longer available') || msg.includes('not found')) {
        await new Promise(r => setTimeout(r, 600));
        continue;
      }
      throw err;
    }
  }

  throw lastErr || new Error('No se pudo conectar con Gemini.');
}

// Llamada a través del script de Google (la clave está guardada allí).
// Se envía como text/plain para que el navegador no bloquee la petición (CORS).
async function callProxy(model, body) {
  const res = await fetch(PROXY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ model, ...body }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    const err = new Error(data?.error?.message || `HTTP ${res.status}`);
    err.status = data?.error?.code || res.status;
    throw err;
  }
  const candidate = data?.candidates?.[0];
  if (!candidate) throw new Error('No se recibió respuesta del modelo.');
  if (candidate.finishReason === 'SAFETY') {
    throw new Error('La respuesta fue bloqueada por filtros de seguridad.');
  }
  const text = candidate?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Respuesta vacía del modelo.');
  return text.trim();
}

// ── ERROR FORMATTER ────────────────────────────────────────────────────────
function formatError(err) {
  const msg = err.message || 'Error desconocido';
  const lower = msg.toLowerCase();

  if (msg.includes('API_KEY_INVALID') || msg.includes('API key not valid')) {
    return isConfigured()
      ? `❌ El asistente no está disponible ahora mismo. Puedes escribir a María en bestardfernandez@hotmail.com. (Detalle: ${msg})`
      : '❌ La API Key no es válida. Ve a ⚙️ ajustes, elimínala e introduce una correcta desde Google AI Studio.';
  }
  if (lower.includes('high demand') || lower.includes('overloaded') || lower.includes('unavailable') || err.status === 503) {
    return '⏳ Gemini tiene mucha demanda ahora mismo (error temporal de Google). Por favor, vuelve a enviar tu pregunta en unos segundos.';
  }
  if (msg.includes('QUOTA') || msg.includes('quota')) {
    return '⚠️ El asistente ha recibido muchas preguntas seguidas. Espera un minuto y vuelve a intentarlo.';
  }
  if (msg.includes('PERMISSION_DENIED')) {
    return '🔒 Permiso denegado. Asegúrate de que tu API Key tiene acceso a Gemini.';
  }
  if (msg.includes('fetch') || msg.includes('network') || msg.includes('NetworkError')) {
    return '📡 Error de red. Comprueba tu conexión a internet e inténtalo de nuevo.';
  }

  return `❌ Error: ${msg}`;
}

// ── HELPERS ────────────────────────────────────────────────────────────────
function scrollBottom() {
  if (messagesArea) {
    requestAnimationFrame(() => {
      messagesArea.scrollTop = messagesArea.scrollHeight;
    });
  }
}

function flashInput(input, placeholder) {
  const original = input.placeholder;
  input.placeholder = placeholder;
  input.style.borderColor = 'rgba(220,50,50,0.5)';
  setTimeout(() => {
    input.placeholder = original;
    input.style.borderColor = '';
  }, 2500);
}

// ── EXPORT init for main script.js ────────────────────────────────────────
window.initChat = initChat;
