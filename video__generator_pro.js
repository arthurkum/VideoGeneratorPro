// VideoGeneratorPro - Base para Gemini
// Genera prompts POSITIVOS y NEGATIVOS para motores de video/imágenes.

// Prompt positivo: instrucciones detalladas para el modelo de video
function buildPositiveVideoPrompt(spec) {
  const {
    userPrompt,          // texto libre del usuario
    topic,
    targetAudience,
    goal,
    tone,
    durationSeconds,
    aspectRatio,
    style,
  } = spec;

  return `
Eres un motor de generación de VIDEO profesional.
Genera un video coherente, estable y sin errores visuales.

Instrucciones de contenido:
- Tema o idea principal: ${topic || userPrompt}
- Público objetivo: ${targetAudience || "audiencia general"}
- Objetivo del video: ${goal || "comunicar el mensaje con claridad y llamar la atención"}
- Tono: ${tone || "profesional, humano y cercano"}
- Duración aproximada: ${durationSeconds || 30} segundos
- Relación de aspecto: ${aspectRatio || "16:9"}
- Estilo visual: ${style || "cinematográfico, nítido, colores equilibrados"}

Requisitos generales:
- Movimiento natural de personajes y cámara.
- Iluminación equilibrada, sin parpadeos.
- Buena composición en cada plano.
- Mantén continuidad entre escenas.

Devuelve solo el video siguiendo estas instrucciones.
`.trim();
}

// Prompt negativo: cosas que el modelo debe EVITAR
function buildNegativeVideoPrompt(extraNegatives = []) {
  const baseNegatives = [
    "baja calidad",
    "baja resolución",
    "imagen borrosa",
    "ruido excesivo",
    "artefactos",
    "distorsión",
    "parpadeo",
    "warping",
    "frames rotos",
    "cortes bruscos sin sentido",
    "anatomía incorrecta",
    "extremidades extra",
    "caras deformes",
    "ojos mal colocados",
    "texto en pantalla",
    "logos",
    "marcas de agua",
    "marcas de tiempo",
    "doble exposición no deseada",
    "escenas incoherentes",
    "estilos visuales mezclados sin intención",
  ];

  return [...baseNegatives, ...extraNegatives].join(", ");
}

// Construye un "job" completo listo para mandar a un motor de video
function buildVideoJob(spec) {
  const positive = buildPositiveVideoPrompt(spec);
  const negative = buildNegativeVideoPrompt(spec.extraNegatives || []);

  return {
    prompt: positive,              // prompt positivo
    negative_prompt: negative,     // prompt negativo
    duration_seconds: spec.durationSeconds || 30,
    aspect_ratio: spec.aspectRatio || "16:9",
    style: spec.style || "cinematic",
    // Aquí puedes agregar más parámetros según tu API:
    // resolution: "1080p",
    // fps: 24,
    // seed: 1234,
  };
}

// Exportar para que Gemini pueda usar las funciones
module.exports = {
  buildPositiveVideoPrompt,
  buildNegativeVideoPrompt,
  buildVideoJob,
};
