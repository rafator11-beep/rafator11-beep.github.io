// Preguntas/retos ligados a los "gustos" opcionales de cada jugador (ver PlayerSetup).
// Cada plantilla usa {taste_player} → se sustituye por el nombre real del jugador
// que puso ese gusto ANTES de entrar al mazo (no es un placeholder dinámico de turno
// como {player}, es fijo: siempre señala a la misma persona). Implican al grupo
// (duelo, votación, apuesta) para que no sea solo el jugador de turno quien actúa.

export const TASTE_CHIPS = [
  { key: 'musica', label: '🎵 Música', emoji: '🎵' },
  { key: 'series', label: '📺 Series', emoji: '📺' },
  { key: 'futbol', label: '⚽ Fútbol', emoji: '⚽' },
  { key: 'gaming', label: '🎮 Gaming', emoji: '🎮' },
  { key: 'viajes', label: '✈️ Viajes', emoji: '✈️' },
  { key: 'comida', label: '🍔 Comida', emoji: '🍔' },
  { key: 'moda', label: '👗 Moda', emoji: '👗' },
  { key: 'cotilleo', label: '📰 Cotilleo', emoji: '📰' },
  { key: 'deporte', label: '🏋️ Deporte', emoji: '🏋️' },
  { key: 'cine', label: '🎬 Cine', emoji: '🎬' },
  { key: 'anime', label: '🐉 Anime/Friki', emoji: '🐉' },
  { key: 'libros', label: '📚 Libros', emoji: '📚' },
  { key: 'mascotas', label: '🐾 Mascotas', emoji: '🐾' },
  { key: 'fiesta', label: '🪩 Salir de fiesta', emoji: '🪩' },
  { key: 'historia', label: '🏛️ Historia', emoji: '🏛️' },
  { key: 'ciencia', label: '🔬 Ciencia', emoji: '🔬' },
  { key: 'redes', label: '📱 Redes/TikTok', emoji: '📱' },
  { key: 'realities', label: '🏝️ Realities', emoji: '🏝️' },
  { key: 'motor', label: '🏎️ Motor', emoji: '🏎️' },
  { key: 'baile', label: '💃 Bailar', emoji: '💃' },
  { key: 'festivales', label: '🎪 Festivales', emoji: '🎪' },
  { key: 'cocinar', label: '👨‍🍳 Cocinar', emoji: '👨‍🍳' },
  { key: 'naturaleza', label: '🌲 Naturaleza', emoji: '🌲' },
  { key: 'arte', label: '🎨 Arte', emoji: '🎨' },
  { key: 'juegosmesa', label: '🎲 Juegos de mesa', emoji: '🎲' },
  { key: 'tecnologia', label: '💻 Tecnología', emoji: '💻' },
  { key: 'horoscopo', label: '🔮 Horóscopo', emoji: '🔮' },
  { key: 'psicologia', label: '🧠 Psicología', emoji: '🧠' },
  { key: 'nostalgia', label: '📼 Los 2000', emoji: '📼' },
] as const;

// "¿Eres más de…?": dos opciones por pregunta. Con las respuestas el mazo
// monta cartas de "¿Quién dijo…?" (la mesa adivina quién contestó qué) y de
// "Bandos" (los de una opción contra los de la otra). Ver src/lib/tasteCards.ts.
export const PROFILE_PAIRS = [
  { key: 'plan', a: { label: '🪩 Fiesta', word: 'de fiesta' }, b: { label: '🛋️ Sofá', word: 'de sofá y manta' } },
  { key: 'sitio', a: { label: '🏖️ Playa', word: 'de playa' }, b: { label: '🏔️ Montaña', word: 'de montaña' } },
  { key: 'hora', a: { label: '🌅 Madrugar', word: 'madrugador/a' }, b: { label: '🌙 Trasnochar', word: 'trasnochador/a' } },
  { key: 'animal', a: { label: '🐶 Perro', word: 'de perros' }, b: { label: '🐱 Gato', word: 'de gatos' } },
  { key: 'sabor', a: { label: '🍫 Dulce', word: 'de dulce' }, b: { label: '🧀 Salado', word: 'de salado' } },
  { key: 'vida', a: { label: '🏙️ Ciudad', word: 'de ciudad' }, b: { label: '🌾 Pueblo', word: 'de pueblo' } },
  { key: 'estacion', a: { label: '☀️ Verano', word: 'de verano' }, b: { label: '❄️ Invierno', word: 'de invierno' } },
  { key: 'mensajes', a: { label: '🎙️ Audios', word: 'de mandar audios' }, b: { label: '⌨️ Escribir', word: 'de escribir' } },
  { key: 'dinero', a: { label: '💰 Ahorrar', word: 'ahorrador/a' }, b: { label: '💸 Gastar', word: 'derrochador/a' } },
  { key: 'puntual', a: { label: '⏰ Puntual', word: 'puntual' }, b: { label: '🐢 Tarde', word: 'de llegar tarde' } },
  { key: 'cebolla', a: { label: '🧅 Con cebolla', word: 'de tortilla con cebolla' }, b: { label: '🥚 Sin cebolla', word: 'de tortilla sin cebolla' } },
  { key: 'movil', a: { label: '🍎 iPhone', word: 'de iPhone' }, b: { label: '🤖 Android', word: 'de Android' } },
  { key: 'bebida', a: { label: '🍺 Cerveza', word: 'de cerveza' }, b: { label: '🍷 Vino', word: 'de vino' } },
  { key: 'estilo', a: { label: '🔥 Reggaetón', word: 'de reggaetón' }, b: { label: '🎸 Rock', word: 'de rock' } },
] as const;

export type ProfileAnswers = Partial<Record<(typeof PROFILE_PAIRS)[number]['key'], 'a' | 'b'>>;

export type TasteKey = typeof TASTE_CHIPS[number]['key'];

// Plantillas por categoría. {taste_player} = la persona que puso ese gusto.
export const TASTE_CARD_TEMPLATES: Record<string, string[]> = {
  musica: [
    "🎯 GUSTOS: Duelo — ¿quién del grupo sabe más de música que {taste_player}? El que pierda el pulso bebe 2.",
    "🎯 GUSTOS: Votad: ¿creéis que a {taste_player} le suena bien cualquier canción con tal de bailar, o tiene gusto de verdad? El grupo decide y el que pierda la votación invita a una ronda imaginaria.",
    "🎯 GUSTOS: {taste_player}, canta 5 segundos de tu canción favorita AHORA MISMO. Si el grupo no la reconoce, bebes 2. Si la reconocen, el que acierte primero reparte 1.",
    "🎯 GUSTOS: Todos a la vez: decid un artista que creéis que le gusta a {taste_player}. El que más se acerque, reparte 2.",
  ],
  series: [
    "🎯 GUSTOS: Votación — ¿qué personaje de serie encaja más con {taste_player}? Discutidlo 20 segundos; el que convenza al grupo, reparte 2.",
    "🎯 GUSTOS: Duelo de spoilers — alguien reta a {taste_player} a adivinar de qué serie habla con una sola pista. Si {taste_player} falla, bebe 2; si acierta, el retador bebe 2.",
    "🎯 GUSTOS: {taste_player}, resume tu serie favorita en 10 segundos sin decir el nombre. Si el grupo no la adivina, bebes 2.",
  ],
  futbol: [
    "🎯 GUSTOS: Duelo de fútbol — alguien del grupo reta a {taste_player} con una pregunta random de fútbol. Quien falle, bebe 2.",
    "🎯 GUSTOS: Votación: ¿quién se cree más forofo del fútbol que {taste_player} sin tener ni idea? El señalado y {taste_player} hacen un mini-duelo; el que pierda bebe 2.",
    "🎯 GUSTOS: {taste_player}, nombra 3 equipos de fútbol en 5 segundos. Si fallas, bebes 2. Si lo consigues, elige a alguien que beba 1 por intentar seguirte el ritmo.",
  ],
  gaming: [
    "🎯 GUSTOS: Duelo — reta a {taste_player} a un piedra-papel-tijera al mejor de 3. El perdedor bebe 2.",
    "🎯 GUSTOS: Votación: ¿quién cree que le ganaría a {taste_player} en su videojuego favorito sin haberlo jugado nunca? El elegido y {taste_player} se lo juegan a cara o cruz; el perdedor bebe 2.",
    "🎯 GUSTOS: {taste_player}, describe tu videojuego favorito con mímica durante 10 segundos sin hablar. Si nadie lo adivina, bebes 2.",
  ],
  viajes: [
    "🎯 GUSTOS: {taste_player}, cuenta el peor destino al que has ido, o el viaje que peor te ha salido. Si no hace gracia, bebes 2.",
    "🎯 GUSTOS: Votación: ¿a qué país mandaríais a {taste_player} de viaje sorpresa sin avisar? El más votado, que lo diga en voz alta y {taste_player} decide si le convence o bebe 1.",
    "🎯 GUSTOS: Todos a la vez: decid un país que creéis que {taste_player} aún no ha visitado. El que acierte más veces, reparte 2.",
  ],
  comida: [
    "🎯 GUSTOS: Duelo — alguien reta a {taste_player} a nombrar 5 platos en 10 segundos. Si falla, bebe 2; si gana, el retador bebe 2.",
    "🎯 GUSTOS: Votación: ¿quién del grupo cocina peor que {taste_player}? El señalado y {taste_player} brindan por su nivel culinario (ambos beben 1).",
    "🎯 GUSTOS: {taste_player}, describe tu plato favorito sin decir ningún ingrediente. Si el grupo no lo adivina en 15 segundos, bebes 2.",
  ],
  moda: [
    "🎯 GUSTOS: Votación: ¿quién viste peor que {taste_player} en este grupo, con cariño? El señalado bebe 1 y {taste_player} reparte 1 por presumido/a.",
    "🎯 GUSTOS: {taste_player}, describe el look más arriesgado que llevarías a una fiesta sin que te importe el qué dirán. Si al grupo le convence, reparte 2; si no, bebes 2.",
  ],
  deporte: [
    "🎯 GUSTOS: {taste_player} dice que le va el deporte: 15 sentadillas ahora mismo contando en voz alta. Si para antes, bebe 2; si las hace, reparte 2.",
    "🎯 GUSTOS: Votad a la de 3: ¿{taste_player} hace deporte de verdad o solo se compra la ropa? Si gana “solo la ropa”, {taste_player} bebe 2.",
    "🎯 GUSTOS: {taste_player}, explica tu rutina de deporte en 15 segundos. Si alguien de la mesa se aburre y bosteza, ese bebe 1; si nadie, reparte 2.",
  ],
  cine: [
    "🎯 GUSTOS: {taste_player}, haz mímica de tu peli favorita durante 20 segundos. Si la adivinan, el que acierte y tú repartís 2; si no, bebes 2.",
    "🎯 GUSTOS: Todos a la vez: decid la peli que creéis que {taste_player} ha visto más veces. {taste_player} dice si alguno acierta; ese reparte 2.",
    "🎯 GUSTOS: {taste_player}, recomiéndale una peli a cada persona de la mesa en 15 segundos. Al que no le convenza la suya, bebe 1; si te quedas en blanco, bebes 2.",
  ],
  anime: [
    "🎯 GUSTOS: {taste_player}, explica el argumento de tu anime, saga o juego friki favorito en 20 segundos a la persona que menos lo conozca. Si no se entera de nada, bebéis los dos.",
    "🎯 GUSTOS: Votad: ¿qué personaje de anime o de cómic sería {taste_player}? El que más convenza a {taste_player} reparte 2.",
    "🎯 GUSTOS: {taste_player}, haz el grito o la pose de ataque de tu personaje favorito. Si la mesa no aplaude, bebes 2.",
  ],
  libros: [
    "🎯 GUSTOS: {taste_player}, resume el último libro que has leído en una frase. La mesa adivina el título; si alguien acierta, reparte 2; si no, bebes 1.",
    "🎯 GUSTOS: Votad: ¿{taste_player} lee de verdad o solo pone fotos con libros? Si gana lo segundo, {taste_player} bebe 2.",
    "🎯 GUSTOS: {taste_player}, recita una frase de un libro que te sepas de memoria. Si no te sale, bebes 2; si sí, reparte 2.",
  ],
  mascotas: [
    "🎯 GUSTOS: {taste_player}, enseña la última foto de una mascota en tu móvil. Si la mesa dice “¡ooooh!” a la vez, repartes 3; si no, bebes 1.",
    "🎯 GUSTOS: {taste_player}, imita a tu mascota (o a la que tendrías) durante 10 segundos. La mesa adivina el animal; si no lo saca, bebes 2.",
    "🎯 GUSTOS: Votad: ¿qué animal sería {taste_player}? {taste_player} elige la respuesta que más le guste: ese reparte 2.",
  ],
  fiesta: [
    "🎯 GUSTOS: {taste_player} dice que le va la fiesta: pon la canción que haría que todo el mundo saliera a la pista. Si nadie baila 5 segundos, bebes 2.",
    "🎯 GUSTOS: {taste_player}, cuenta en 20 segundos tu mejor noche de fiesta. Si la mesa la vota épica, repartes 3; si no, bebes 2.",
    "🎯 GUSTOS: Votad: ¿quién de la mesa aguantaría más de fiesta que {taste_player}? El elegido y {taste_player} hacen piedra-papel-tijera; el que pierda bebe 2.",
  ],
  historia: [
    "🎯 GUSTOS: {taste_player}, cuenta en 20 segundos el dato histórico más loco que sepas. Si la mesa no lo sabía, repartes 2; si alguien ya lo sabía, bebes 1.",
    "🎯 GUSTOS: Votad: si {taste_player} viajara al pasado, ¿a qué época iría? {taste_player} dice si acertáis; el que más se acerque reparte 2.",
    "🎯 GUSTOS: {taste_player}, haz de guía turístico de un monumento y preséntalo como si fuera una discoteca. Si la mesa se ríe, repartes 2.",
  ],
  ciencia: [
    "🎯 GUSTOS: {taste_player}, explica algo científico (por qué el cielo es azul, por qué flota un barco…) como si la mesa tuviera 5 años. Si nadie lo entiende, bebes 2.",
    "🎯 GUSTOS: {taste_player}, di un dato científico que parezca mentira. La mesa vota si es verdad; los que fallen beben 1.",
    "🎯 GUSTOS: Votad: ¿{taste_player} sería el científico que salva el mundo o el que lo destruye sin querer? Si gana destruir, {taste_player} bebe 2.",
  ],
  cotilleo: [
    "🎯 GUSTOS: {taste_player}, cuenta el último cotilleo que te has enterado y que no sea sobre nadie de esta mesa. Si no tienes ninguno, bebes 2.",
    "🎯 GUSTOS: Votación: ¿quién se entera antes de todo, {taste_player} o el grupo entero junto? Si gana {taste_player}, reparte 2. Si gana el grupo, {taste_player} bebe 2.",
  ],
  redes: [
    "🎯 GUSTOS: {taste_player}, haz ahora mismo el baile o el trend de TikTok que mejor te sepas. Si la mesa no lo reconoce, bebes 2.",
    "🎯 GUSTOS: {taste_player}, enseña tu último vídeo guardado o reenviado. Si te niegas, bebes 3.",
    "🎯 GUSTOS: {taste_player}, di 3 influencers en 10 segundos. Por cada uno que falte, bebes 1.",
  ],
  realities: [
    "🎯 GUSTOS: {taste_player}, ¿a quién de la mesa meterías en un reality y en cuál? Explícalo; si la mesa no está de acuerdo, bebes 2.",
    "🎯 GUSTOS: {taste_player}, haz de presentador/a de reality y anuncia la expulsión de alguien de la mesa con todo el drama. Si la mesa no aplaude, bebes 2.",
    "🎯 GUSTOS: {taste_player}, di 3 realities de la tele en 10 segundos. Por cada uno que falte, bebes 1.",
  ],
  motor: [
    "🎯 GUSTOS: {taste_player}, di 5 marcas de coches en 10 segundos. Por cada una que falte, bebes 1.",
    "🎯 GUSTOS: {taste_player}, imita el ruido de un coche de carreras arrancando. La mesa puntúa del 1 al 10; si baja de 6, bebes 2.",
    "🎯 GUSTOS: {taste_player}, di 3 pilotos de Fórmula 1 o MotoGP en 10 segundos. Si te atascas, bebes 2.",
  ],
  baile: [
    "🎯 GUSTOS: {taste_player}, 15 segundos bailando sin música en medio de la mesa. Si alguien se ríe, reparte 2; si no, bebes 1.",
    "🎯 GUSTOS: {taste_player}, enseña un paso de baile a la persona de tu derecha. Si no le sale, bebéis los dos.",
    "🎯 GUSTOS: {taste_player}, baila como bailaría cada persona de la mesa (5 segundos por persona). La mesa decide si se ha clavado alguna; si no, bebes 2.",
  ],
  festivales: [
    "🎯 GUSTOS: {taste_player}, cuenta tu peor momento en un festival en 20 segundos. Si la mesa no se lo cree, bebes 2.",
    "🎯 GUSTOS: {taste_player}, di 3 festivales de España en 10 segundos. Por cada uno que falte, bebes 1.",
    "🎯 GUSTOS: {taste_player}, monta el cartel de tu festival soñado con 3 artistas. Si alguien de la mesa no conoce a ninguno, bebes 2.",
  ],
  cocinar: [
    "🎯 GUSTOS: {taste_player}, explica en 20 segundos tu receta estrella como si fuera un programa de cocina. Si la mesa no lo compraría, bebes 2.",
    "🎯 GUSTOS: {taste_player}, la mesa te dice 3 ingredientes al azar y tienes 10 segundos para inventar un plato con ellos. Si no convence, bebes 2.",
    "🎯 GUSTOS: {taste_player}, ¿qué es lo peor que has cocinado nunca? Cuéntalo o bebe 2.",
  ],
  naturaleza: [
    "🎯 GUSTOS: {taste_player}, di 5 árboles o plantas en 10 segundos. Por cada uno que falte, bebes 1.",
    "🎯 GUSTOS: {taste_player}, imita el sonido de 3 animales del bosque. La mesa tiene que adivinarlos; por cada fallo, bebes 1.",
    "🎯 GUSTOS: {taste_player}, cuenta tu mejor ruta o excursión en 20 segundos. Si la mesa se aburre, bebes 2.",
  ],
  arte: [
    "🎯 GUSTOS: {taste_player}, dibuja a alguien de la mesa en 20 segundos (en el móvil o en una servilleta). Si no adivinan quién es, bebes 2.",
    "🎯 GUSTOS: {taste_player}, di 4 pintores en 10 segundos. Por cada uno que falte, bebes 1.",
    "🎯 GUSTOS: {taste_player}, posa como un cuadro famoso. Si la mesa adivina cuál, repartes 2; si no, bebes 2.",
  ],
  juegosmesa: [
    "🎯 GUSTOS: {taste_player}, explica las reglas de tu juego de mesa favorito en 20 segundos. Si la mesa no lo entiende, bebes 2.",
    "🎯 GUSTOS: {taste_player}, ¿a quién de la mesa nunca dejarías ser la banca en un juego de mesa? Esa persona bebe 1 y puede vengarse mandándote beber 1.",
    "🎯 GUSTOS: {taste_player}, di 5 juegos de mesa en 10 segundos. Por cada uno que falte, bebes 1.",
  ],
  tecnologia: [
    "🎯 GUSTOS: {taste_player}, explica qué es la inteligencia artificial en 15 segundos a alguien que no sabe nada. Si la mesa no lo entiende, bebes 2.",
    "🎯 GUSTOS: {taste_player}, ¿cuántas horas de pantalla llevas hoy? Enséñalo. Si pasa de 5 horas, bebes 2.",
    "🎯 GUSTOS: {taste_player}, di 4 marcas de móviles en 10 segundos. Por cada una que falte, bebes 1.",
  ],
  horoscopo: [
    "🎯 GUSTOS: {taste_player}, adivina el signo del zodiaco de la persona de tu izquierda. Si fallas, bebes 2; si aciertas, repartes 2.",
    "🎯 GUSTOS: {taste_player}, haz el horóscopo de esta noche para cada persona de la mesa en una frase. La predicción más loca hace beber 1 a su protagonista.",
    "🎯 GUSTOS: {taste_player}, di los 12 signos del zodiaco en 15 segundos. Si te falta alguno, bebes 2.",
  ],
  psicologia: [
    "🎯 GUSTOS: {taste_player}, analiza en 15 segundos a la persona de tu derecha como si fuera tu paciente. Si esa persona dice que has acertado, reparte 2; si no, bebes 2.",
    "🎯 GUSTOS: {taste_player}, ¿quién de la mesa es más red flag? Explícalo en 10 segundos; esa persona bebe 1.",
    "🎯 GUSTOS: {taste_player}, define a cada persona de la mesa con una palabra. Quien no esté de acuerdo con la suya bebe 1.",
  ],
  nostalgia: [
    "🎯 GUSTOS: {taste_player}, canta la sintonía de una serie o dibujo de los 2000. Si la mesa no la reconoce, bebes 2.",
    "🎯 GUSTOS: {taste_player}, di 3 cosas que tenías de pequeño que ya no existen. Si te atascas, bebes 2.",
    "🎯 GUSTOS: {taste_player}, ¿cuál era tu nick de Messenger o tu primera foto de perfil? Descríbelo o bebe 3.",
  ],
};
