// Cartas con respuesta oculta: el texto lleva la solución detrás de 🔒.
//   "🧠 ¿Qué fue antes…? 🔒 El teléfono (1876)"
// La carta enseña solo la pregunta y un botón "Ver respuesta", para que la
// mesa piense y apueste antes de saberla.
export const ANSWER_MARK = '🔒';

export function splitCardAnswer(text: string): { question: string; answer: string | null } {
  if (!text) return { question: '', answer: null };
  const i = text.indexOf(ANSWER_MARK);
  if (i === -1) return { question: text, answer: null };
  const answer = text.slice(i + ANSWER_MARK.length).trim();
  return { question: text.slice(0, i).trim(), answer: answer || null };
}

/** Solo la pregunta (para móviles conectados, voz, etc.). */
export function stripCardAnswer(text: string): string {
  return splitCardAnswer(text).question;
}
