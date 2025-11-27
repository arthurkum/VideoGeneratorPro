# VideoGeneratorPro

Utilidad para generar prompts positivos y negativos para videos con IA.

Funciones principales (video_generator_pro.js):
- buildPositiveVideoPrompt(spec): crea un prompt detallado para el motor de video.
- buildNegativeVideoPrompt(extraNegatives): lista de cosas que el modelo debe evitar.
- buildVideoJob(spec): devuelve un objeto con:
  - prompt
  - negative_prompt
  - duration_seconds
  - aspect_ratio
  - style

Uso típico dentro de Gemini:
1. Pedir al usuario datos del video (tema, público, objetivo, duración, estilo).
2. Llamar a buildVideoJob(spec).
3. Enviar prompt y negative_prompt al motor de generación de video.
