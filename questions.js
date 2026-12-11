/**
 * Banco de preguntas, categorías, niveles de complejidad y catálogo de premios
 * para la Trivia Navideña de 5S y los 8 Desperdicios.
 *
 * - 64 preguntas totales: 8 categorías × 4 niveles de complejidad × 2 preguntas por nivel.
 * - Inventario real cargado desde Lean-rewards (ajustable en vivo con el botón 🎁).
 */

const PRIZE_CATALOG = [
  // ==================== NIVEL FÁCIL (⭐) ====================
  {
    id: 'plumas',
    name: 'Pluma táctil con resaltador',
    icon: '🖊️',
    difficulty: 'facil',
    defaultStock: 86
  },
  {
    id: 'correas',
    name: 'Correa portagafete',
    icon: '🪪',
    difficulty: 'facil',
    defaultStock: 58
  },
  {
    id: 'alcancia',
    name: 'Alcancía puerquito',
    icon: '🐷',
    difficulty: 'facil',
    defaultStock: 24
  },
  {
    id: 'tote-bags',
    name: 'Tote Bag de tela',
    icon: '🛍️',
    difficulty: 'facil',
    defaultStock: 15
  },
  {
    id: 'llaveros',
    name: 'Llavero de casco',
    icon: '⛑️',
    difficulty: 'facil',
    defaultStock: 13
  },
  {
    id: 'libreta',
    name: 'Libreta con pluma',
    icon: '📓',
    difficulty: 'facil',
    defaultStock: 12
  },
  {
    id: 'pelota-antiestres',
    name: 'Pelota anti-estrés',
    icon: '🔵',
    difficulty: 'facil',
    defaultStock: 4
  },
  {
    id: 'impermeable',
    name: 'Impermeable portátil',
    icon: '🌧️',
    difficulty: 'facil',
    defaultStock: 4
  },

  // ==================== NIVEL MEDIA (⭐⭐) ====================
  {
    id: 'cilindros-popote',
    name: 'Cilindro con popote (500 ml)',
    icon: '🥤',
    difficulty: 'media',
    defaultStock: 15
  },
  {
    id: 'flexometros',
    name: 'Flexómetro de 10 m',
    icon: '📏',
    difficulty: 'media',
    defaultStock: 15
  },
  {
    id: 'botella-transparente',
    name: 'Botella transparente (500 ml)',
    icon: '🧴',
    difficulty: 'media',
    defaultStock: 12
  },
  {
    id: 'taza-termica',
    name: 'Taza térmica',
    icon: '☕',
    difficulty: 'media',
    defaultStock: 12
  },
  {
    id: 'paraguas',
    name: 'Paraguas de tela',
    icon: '☂️',
    difficulty: 'media',
    defaultStock: 11
  },
  {
    id: 'lonchera',
    name: 'Lonchera de tela',
    icon: '🍱',
    difficulty: 'media',
    defaultStock: 10
  },
  {
    id: 'cilindros-1l',
    name: 'Cilindro (1 L / 500 ml)',
    icon: '💧',
    difficulty: 'media',
    defaultStock: 6
  },
  {
    id: 'botella-metal',
    name: 'Botella de metal (500 ml)',
    icon: '🍾',
    difficulty: 'media',
    defaultStock: 5
  },
  {
    id: 'desarmador',
    name: 'Kit desarmador multiusos',
    icon: '🪛',
    difficulty: 'media',
    defaultStock: 5
  },
  {
    id: 'cilindro-tapadera',
    name: 'Cilindro con tapadera (500 ml)',
    icon: '🥤',
    difficulty: 'media',
    defaultStock: 4
  },
  {
    id: 'tupper',
    name: 'Tupper con cubiertos',
    icon: '🥡',
    difficulty: 'media',
    defaultStock: 4
  },
  {
    id: 'vaso-termico',
    name: 'Vaso térmico',
    icon: '🧊',
    difficulty: 'media',
    defaultStock: 2
  },
  {
    id: 'balon',
    name: 'Balón de fútbol',
    icon: '⚽',
    difficulty: 'media',
    defaultStock: 2
  },

  // ==================== NIVEL DIFÍCIL (⭐⭐⭐) ====================
  {
    id: 'hieleras',
    name: 'Hielera térmica de tela',
    icon: '🧊',
    difficulty: 'dificil',
    defaultStock: 31
  },
  {
    id: 'termos',
    name: 'Termo',
    icon: '🌡️',
    difficulty: 'dificil',
    defaultStock: 24
  },
  {
    id: 'audifonos-bt',
    name: 'Audífonos inalámbricos BT',
    icon: '🎧',
    difficulty: 'dificil',
    defaultStock: 24
  },
  {
    id: 'termos-bocina',
    name: 'Termo con bocina Bluetooth',
    icon: '🔊',
    difficulty: 'dificil',
    defaultStock: 12
  },
  {
    id: 'bocinas',
    name: 'Bocina Bluetooth',
    icon: '🎵',
    difficulty: 'dificil',
    defaultStock: 10
  },
  {
    id: 'mouse-bt',
    name: 'Mouse Bluetooth',
    icon: '🖱️',
    difficulty: 'dificil',
    defaultStock: 9
  },
  {
    id: 'bateria',
    name: 'Batería recargable (Power Bank)',
    icon: '🔋',
    difficulty: 'dificil',
    defaultStock: 8
  },
  {
    id: 'puerto-hdmi',
    name: 'Puerto multicontactos HDMI',
    icon: '🔌',
    difficulty: 'dificil',
    defaultStock: 4
  },
  {
    id: 'multicontactos-usb',
    name: 'Multiconector USB',
    icon: '🔌',
    difficulty: 'dificil',
    defaultStock: 2
  },
  {
    id: 'pinza-multiusos',
    name: 'Pinza multiusos portátil',
    icon: '🔧',
    difficulty: 'dificil',
    defaultStock: 1
  },

  // ==================== NIVEL EXPERTO (🏆) ====================
  {
    id: 'mochilas',
    name: 'Mochila de tela',
    icon: '🎒',
    difficulty: 'experto',
    defaultStock: 26
  },
  {
    id: 'maleta',
    name: 'Maleta grande de tela',
    icon: '🧳',
    difficulty: 'experto',
    defaultStock: 12
  },
  {
    id: 'audifonos-diadema',
    name: 'Audífonos de diadema BT',
    icon: '🎧',
    difficulty: 'experto',
    defaultStock: 5
  },
  {
    id: 'kit-emergencia',
    name: 'Kit de emergencia',
    icon: '🧰',
    difficulty: 'experto',
    defaultStock: 1
  }
];

const DIFFICULTY_LEVELS = {
  facil: {
    id: 'facil',
    label: 'Fácil',
    stars: '⭐',
    order: 0,
    badgeClass: 'diff-facil'
  },
  media: {
    id: 'media',
    label: 'Media',
    stars: '⭐⭐',
    order: 1,
    badgeClass: 'diff-media'
  },
  dificil: {
    id: 'dificil',
    label: 'Difícil',
    stars: '⭐⭐⭐',
    order: 2,
    badgeClass: 'diff-dificil'
  },
  experto: {
    id: 'experto',
    label: 'Experto',
    stars: '🏆',
    order: 3,
    badgeClass: 'diff-experto'
  }
};

const TRIVIA_CATEGORIES = [
  {
    id: 'seiri-seiton',
    label: 'Seiri y Seiton',
    shortLabel: 'Seiri / Seiton',
    subtitle: 'Clasificar y Ordenar',
    icon: '🎄',
    color: '#c62828',
    textColor: '#ffffff'
  },
  {
    id: 'seiso',
    label: 'Seiso',
    shortLabel: 'Seiso (Limpiar)',
    subtitle: 'Limpieza e Inspección',
    icon: '✨',
    color: '#1b5e20',
    textColor: '#ffffff'
  },
  {
    id: 'seiketsu-shitsuke',
    label: 'Seiketsu y Shitsuke',
    shortLabel: 'Estandarizar',
    subtitle: 'Estandarizar y Disciplina',
    icon: '⭐',
    color: '#c48f00',
    textColor: '#1a1200'
  },
  {
    id: 'transporte-movimiento',
    label: 'Transporte y Movimiento',
    shortLabel: 'Transp. / Mov.',
    subtitle: 'Desperdicios de desplazamiento',
    icon: '🛷',
    color: '#8e1b2a',
    textColor: '#ffffff'
  },
  {
    id: 'espera-sobreproduccion',
    label: 'Espera y Sobreproducción',
    shortLabel: 'Espera / Sobrepr.',
    subtitle: 'Flujo y ritmo de trabajo',
    icon: '⏰',
    color: '#145a32',
    textColor: '#ffffff'
  },
  {
    id: 'inventario-sobreproceso',
    label: 'Inventario y Sobreproceso',
    shortLabel: 'Inv. / Sobreproc.',
    subtitle: 'Excesos de stock y proceso',
    icon: '🎁',
    color: '#b7791f',
    textColor: '#ffffff'
  },
  {
    id: 'defectos-talento',
    label: 'Defectos y Talento',
    shortLabel: 'Defectos / Talento',
    subtitle: 'Calidad y potencial humano',
    icon: '🎅',
    color: '#a31621',
    textColor: '#ffffff'
  },
  {
    id: 'reto-navideno',
    label: '¡Reto Sorpresa!',
    shortLabel: 'Reto Sorpresa',
    subtitle: '5S y 8 Desperdicios',
    icon: '❄️',
    color: '#163d5c',
    textColor: '#ffffff'
  }
];

const TRIVIA_QUESTIONS = [
  // ==================== 1. SEIRI Y SEITON (8 preguntas: 2 por nivel) ====================
  {
    category: 'seiri-seiton',
    difficulty: 'facil',
    question: '¿Cuál es el objetivo principal de la primera "S" (Seiri - Clasificar)?',
    options: [
      'Separar lo necesario de lo innecesario y retirar lo que no se usa en el área',
      'Barrer y trapear el piso al final de cada turno',
      'Pintar todas las máquinas del mismo color',
      'Aumentar el inventario de herramientas por si acaso'
    ],
    correctIndex: 0,
    explanation: 'Seiri consiste en distinguir lo necesario de lo innecesario y eliminar del puesto de trabajo aquello que no aporta valor.'
  },
  {
    category: 'seiri-seiton',
    difficulty: 'facil',
    question: '¿Qué frase resume mejor la segunda "S" (Seiton - Ordenar)?',
    options: [
      'Un lugar para cada cosa y cada cosa en su lugar',
      'Guardar todo en cajas cerradas para que no se vea',
      'Limpiar únicamente cuando haya auditoría',
      'Producir lo más rápido posible sin parar'
    ],
    correctIndex: 0,
    explanation: 'Seiton busca organizar los elementos necesarios de forma visual y ergonómica para encontrarlos y devolverlos fácilmente.'
  },
  {
    category: 'seiri-seiton',
    difficulty: 'media',
    question: 'En 5S, ¿para qué se utilizan las "Tarjetas Rojas" durante la etapa de Seiri?',
    options: [
      'Para identificar artículos sospechosos de ser innecesarios y decidir su destino',
      'Para sancionar a los operadores que llegan tarde',
      'Para marcar los regalos navideños del departamento',
      'Para indicar las salidas de emergencia'
    ],
    correctIndex: 0,
    explanation: 'Las tarjetas rojas señalan objetos dudosos o innecesarios para reubicarlos, repararlos, reciclarlos o desecharlos.'
  },
  {
    category: 'seiri-seiton',
    difficulty: 'media',
    question: 'Un tablero de sombras (shadow board) con la silueta de cada herramienta es un ejemplo clásico de:',
    options: [
      'Seiton (Ordenar)',
      'Seiso (Limpiar)',
      'Sobreproducción',
      'Desperdicio de Espera'
    ],
    correctIndex: 0,
    explanation: 'El tablero de sombras facilita ubicar y devolver herramientas, y muestra al instante si falta alguna.'
  },
  {
    category: 'seiri-seiton',
    difficulty: 'dificil',
    question: 'Si una herramienta se usa cada hora en la estación, según el criterio de frecuencia de Seiton, ¿dónde debe ubicarse?',
    options: [
      'En el punto de uso, al alcance inmediato de la mano sin desplazarse',
      'En el almacén central bajo llave para evitar extravíos',
      'En un gabinete compartido al final del pasillo',
      'En una caja cerrada debajo de la mesa de trabajo'
    ],
    correctIndex: 0,
    explanation: 'En Seiton el acomodo responde a la frecuencia de uso: lo de uso constante va en el punto de uso para eliminar desperdicio de Movimiento.'
  },
  {
    category: 'seiri-seiton',
    difficulty: 'dificil',
    question: 'Al aplicar Seiri con tarjetas rojas, ¿cuál es el paso correcto con los artículos etiquetados antes de desecharlos?',
    options: [
      'Moverlos a un área de cuarentena temporal con fecha límite y responsable para definir su disposición',
      'Tirarlos inmediatamente a la basura sin avisar a nadie',
      'Dejarlos en el mismo lugar todo el año por si alguien los reclama',
      'Esconderlos en otra línea de producción'
    ],
    correctIndex: 0,
    explanation: 'El área de cuarentena de tarjetas rojas permite validar con ingeniería, mantenimiento o almacén si se reubica, vende, recicla o desecha.'
  },
  {
    category: 'seiri-seiton',
    difficulty: 'experto',
    question: '¿Cómo se integra el principio de "Gestión Visual y Regla de los 30 Segundos" en un Seiton de nivel avanzado?',
    options: [
      'Cualquier persona, incluso nueva en el área, debe poder encontrar y devolver cualquier objeto o detectar un faltante en menos de 30 segundos',
      'Todos los operadores deben terminar su operación completa en 30 segundos',
      'Cada cambio de modelo debe durar menos de 30 segundos sin herramientas',
      'Las auditorías 5S solo deben durar 30 segundos por departamento'
    ],
    correctIndex: 0,
    explanation: 'Un Seiton maduro usa códigos de color, máximos/mínimos, direcciones y sombras para que el estado normal y anormal sea obvio en segundos.'
  },
  {
    category: 'seiri-seiton',
    difficulty: 'experto',
    question: 'En ingeniería de piso, ¿cómo impacta directamente una mala ejecución de Seiri y Seiton en el SMED (cambio rápido de herramental)?',
    options: [
      'Convierte actividades externas en tiempo muerto interno por buscar dados, llaves o pernos, disparando el tiempo de cambio',
      'Reduce el Takt Time del cliente automáticamente',
      'Elimina la necesidad de calibrar los parámetros de proceso',
      'Aumenta el OEE al mantener herramental extra junto a la prensa'
    ],
    correctIndex: 0,
    explanation: 'Sin Seiri/Seiton, los técnicos pierden minutos valiosos buscando herramientas durante el paro de máquina, arruinando el SMED y el OEE.'
  },

  // ==================== 2. SEISO (8 preguntas: 2 por nivel) ====================
  {
    category: 'seiso',
    difficulty: 'facil',
    question: '¿Quién es responsable de mantener la limpieza del puesto de trabajo en un sistema 5S?',
    options: [
      'Cada persona que trabaja en esa área, todos los días',
      'Exclusivamente el equipo de intendencia',
      'Solo los supervisores de turno',
      'Únicamente el personal de nuevo ingreso'
    ],
    correctIndex: 0,
    explanation: 'En 5S la limpieza es parte del trabajo diario de cada integrante del equipo, fomentando sentido de pertenencia.'
  },
  {
    category: 'seiso',
    difficulty: 'facil',
    question: '¿Qué beneficio directo aporta mantener las áreas y pisos limpios y libres de derrames?',
    options: [
      'Mayor seguridad laboral y prevención de resbalones o accidentes',
      'Incremento del inventario en proceso',
      'Aumento del tiempo de espera',
      'Más retrabajos en la línea'
    ],
    correctIndex: 0,
    explanation: 'Un área limpia reduce drásticamente riesgos de accidentes, contaminación de productos y averías.'
  },
  {
    category: 'seiso',
    difficulty: 'media',
    question: 'Además de dejar el área impecable, ¿qué otro propósito clave tiene Seiso (Limpiar)?',
    options: [
      'Inspeccionar equipos para detectar fugas, desgaste o anomalías a tiempo',
      'Reemplazar por completo al área de mantenimiento',
      'Ocupar tiempo libre cuando no hay pedidos',
      'Esconder piezas defectuosas debajo de las mesas'
    ],
    correctIndex: 0,
    explanation: 'En 5S, "limpiar es inspeccionar": al limpiar detectamos fugas de aceite, tornillos flojos o desgaste antes de que fallen.'
  },
  {
    category: 'seiso',
    difficulty: 'media',
    question: 'Durante la limpieza de una máquina detectas un goteo pequeño de aceite. Según Seiso, ¿qué debes hacer?',
    options: [
      'Limpiarlo, reportar la anomalía y buscar corregir la fuga de raíz',
      'Ignorarlo porque todavía funciona bien la máquina',
      'Poner un trapo encima y olvidarlo',
      'Esperar hasta que la máquina deje de funcionar'
    ],
    correctIndex: 0,
    explanation: 'Detectar y atender anomalías pequeñas durante Seiso previene fallas mayores y accidentes.'
  },
  {
    category: 'seiso',
    difficulty: 'dificil',
    question: 'En la etapa de Seiso, ¿qué estrategia elimina el desperdicio de limpiar lo mismo todos los días?',
    options: [
      'Identificar y eliminar las fuentes de contaminación y áreas de difícil acceso de raíz',
      'Contratar más personal solo para barrer constantemente',
      'Limpiar únicamente una vez al mes antes de fin de año',
      'Colocar cartones sobre el piso para absorber fugas'
    ],
    correctIndex: 0,
    explanation: 'En Seiso avanzado se atacan las Fuentes de Contaminación (Fugas, rebabas, polvo) y Lugares de Difícil Acceso (LIDA).'
  },
  {
    category: 'seiso',
    difficulty: 'dificil',
    question: '¿Cómo se relaciona Seiso con la prevención de microparos y fallas imprevistas en maquinaria?',
    options: [
      'Al remover polvo, rebaba y grasa acumulada se evitan sensores bloqueados, sobrecalentamiento y desgaste acelerado',
      'La limpieza solo mejora la estética y no influye en el desempeño técnico',
      'Permite eliminar por completo el mantenimiento preventivo programado',
      'Aumenta la velocidad nominal de los motores'
    ],
    correctIndex: 0,
    explanation: 'Gran parte de los microparos y fallas crónicas provienen de suciedad en sensores, guías, filtros y sistemas neumáticos.'
  },
  {
    category: 'seiso',
    difficulty: 'experto',
    question: 'En TPM (Mantenimiento Productivo Total), ¿qué paso del Mantenimiento Autónomo nace directamente de Seiso?',
    options: [
      'Paso 1 (Limpieza Inicial como Inspección) y Paso 2 (Eliminar Fuentes de Contaminación y Lugares de Difícil Acceso - LIDA)',
      'Únicamente la compra de maquinaria nueva de reemplazo',
      'El cálculo financiero de depreciación de activos',
      'La reducción de turnos nocturnos en producción'
    ],
    correctIndex: 0,
    explanation: 'Seiso es la puerta de entrada al Mantenimiento Autónomo de TPM: detectar etiquetas de anomalías (fuguai) y eliminar sus causas raíz.'
  },
  {
    category: 'seiso',
    difficulty: 'experto',
    question: '¿Qué combinación de herramientas técnicas convierte una anomalía encontrada en Seiso en una mejora permanente de confiabilidad?',
    options: [
      'Etiquetado de anomalías (Tarjetas TPM), análisis de causa raíz (5 Porqués) y modificación de diseño/guarda para eliminar la fuga',
      'Aumentar la frecuencia de trapeado de 1 a 4 veces por turno',
      'Colocar una charola recolectora sin investigar el sello dañado',
      'Reportarlo verbalmente al cambio de turno sin registro'
    ],
    correctIndex: 0,
    explanation: 'Una charola solo contiene el síntoma; el enfoque Lean/TPM documenta la anomalía, analiza la causa raíz y elimina la fuente.'
  },

  // ==================== 3. SEIKETSU Y SHITSUKE (8 preguntas: 2 por nivel) ====================
  {
    category: 'seiketsu-shitsuke',
    difficulty: 'facil',
    question: '¿Qué significa la cuarta "S" (Seiketsu - Estandarizar)?',
    options: [
      'Crear reglas claras, ayudas visuales y rutinas para mantener las primeras 3S',
      'Tirar todos los documentos físicos de la planta',
      'Cambiar el acomodo del área cada semana',
      'Trabajar sin procedimientos escritos'
    ],
    correctIndex: 0,
    explanation: 'Seiketsu establece estándares visuales, responsabilidades y frecuencias para que el orden y limpieza se mantengan siempre igual.'
  },
  {
    category: 'seiketsu-shitsuke',
    difficulty: 'facil',
    question: '¿Cuál es el significado de la quinta "S" (Shitsuke)?',
    options: [
      'Disciplina: convertir el respeto a los estándares 5S en un hábito diario',
      'Decoración navideña del área de producción',
      'Desarmar las máquinas cada viernes',
      'Duplicar el número de inspecciones'
    ],
    correctIndex: 0,
    explanation: 'Shitsuke es sostener y mejorar continuamente las 5S mediante el hábito, el compromiso y la autodisciplina.'
  },
  {
    category: 'seiketsu-shitsuke',
    difficulty: 'media',
    question: 'Colocar fotografías de "estado ideal" y checklists diarios en una estación es un ejemplo de:',
    options: [
      'Seiketsu (Estandarizar)',
      'Desperdicio de Inventario',
      'Desperdicio de Transporte',
      'Sobreproducción'
    ],
    correctIndex: 0,
    explanation: 'Las ayudas visuales como fotos del estado estándar permiten que cualquiera identifique desviaciones en segundos.'
  },
  {
    category: 'seiketsu-shitsuke',
    difficulty: 'media',
    question: '¿Cuál de estas acciones ayuda más a fortalecer Shitsuke (Disciplina) en el equipo?',
    options: [
      'Auditorías periódicas constructivas, liderazgo con el ejemplo y reconocimiento',
      'Ocultar los resultados de las evaluaciones',
      'Aplicar 5S solo cuando vienen visitas externas',
      'No capacitar al personal de nuevo ingreso'
    ],
    correctIndex: 0,
    explanation: 'El ejemplo de los líderes, la retroalimentación constante y reconocer los logros consolidan el hábito de 5S.'
  },
  {
    category: 'seiketsu-shitsuke',
    difficulty: 'dificil',
    question: '¿Por qué suele considerarse a Shitsuke (Disciplina) la "S" más desafiante de sostener?',
    options: [
      'Porque requiere constancia diaria y cambio de hábitos para no volver al desorden cuando baja la supervisión',
      'Porque necesita software industrial muy costoso',
      'Porque solo se puede aplicar una vez al año',
      'Porque prohíbe modificar estándares cuando el proceso mejora'
    ],
    correctIndex: 0,
    explanation: 'Ordenar un día es fácil; sostener el estándar cada turno como parte natural de la cultura requiere liderazgo y disciplina.'
  },
  {
    category: 'seiketsu-shitsuke',
    difficulty: 'dificil',
    question: 'En Seiketsu, ¿qué debe definir un buen estándar visual de limpieza y orden para evitar confusiones entre turnos?',
    options: [
      'Qué hacer, dónde, cómo, con qué herramienta, en cuánto tiempo y quién es responsable (5W1H)',
      'Únicamente una frase motivacional pegada en la pared',
      'Una lista genérica igual para oficinas y prensas pesadas',
      'Solo la calificación final de la auditoría mensual'
    ],
    correctIndex: 0,
    explanation: 'Un estándar efectivo elimina ambigüedades: define responsable, método, frecuencia y criterio visual de aceptación.'
  },
  {
    category: 'seiketsu-shitsuke',
    difficulty: 'experto',
    question: '¿Para qué sirve un tablero Kamishibai (tarjetas rojo/verde por capas) dentro de Seiketsu y Shitsuke?',
    options: [
      'Para ejecutar auditorías rápidas y visuales por niveles de liderazgo (LPA) verificando el cumplimiento diario de estándares',
      'Para calcular el pago de horas extras del personal',
      'Para sustituir las órdenes de producción del ERP',
      'Para almacenar inventario de seguridad en el almacén'
    ],
    correctIndex: 0,
    explanation: 'Kamishibai hace visibles en el Gemba las verificaciones periódicas de estándares (verde = conforme, rojo = desviación con acción).'
  },
  {
    category: 'seiketsu-shitsuke',
    difficulty: 'experto',
    question: 'Según Taiichi Ohno, "donde no hay estándar no puede haber Kaizen". ¿Qué significa esto al conectar Seiketsu con la mejora continua?',
    options: [
      'El estándar fija la línea base actual para detectar desviaciones y sirve como punto de partida para elevarlo a un nuevo nivel mejorado',
      'Una vez creado un estándar jamás se debe cambiar ni mejorar',
      'El estándar solo sirve para auditar y penalizar errores',
      'Kaizen reemplaza la necesidad de tener trabajo estandarizado'
    ],
    correctIndex: 0,
    explanation: 'Sin estándar, cualquier mejora se degrada rápidamente; el ciclo SDCA (Estandarizar) estabiliza cada avance logrado por PDCA (Kaizen).'
  },

  // ==================== 4. TRANSPORTE Y MOVIMIENTO (8 preguntas: 2 por nivel) ====================
  {
    category: 'transporte-movimiento',
    difficulty: 'facil',
    question: 'Un operador camina 20 metros varias veces por turno solo para buscar una llave que no está en su estación. ¿Qué desperdicio es?',
    options: [
      'Movimiento innecesario',
      'Sobreproducción',
      'Inventario',
      'Defectos'
    ],
    correctIndex: 0,
    explanation: 'Buscar herramientas o caminar de más por mal acomodo es desperdicio de Movimiento, y se reduce aplicando Seiton.'
  },
  {
    category: 'transporte-movimiento',
    difficulty: 'facil',
    question: 'Llevar tarimas de producto en proceso de una nave a otra y luego regresarlas al mismo punto es un ejemplo de:',
    options: [
      'Desperdicio de Transporte',
      'Talento no utilizado',
      'Seiketsu (Estandarizar)',
      'Desperdicio de Espera'
    ],
    correctIndex: 0,
    explanation: 'Mover materiales de un lado a otro sin agregar valor incrementa costos, tiempos y riesgo de dañar el producto.'
  },
  {
    category: 'transporte-movimiento',
    difficulty: 'media',
    question: '¿Qué riesgo adicional genera el exceso de Transporte de materiales dentro de la planta?',
    options: [
      'Daños o golpes al producto, retrasos y mayor riesgo de incidentes',
      'Mejora automática de la calidad',
      'Eliminación total de defectos',
      'Reducción del desgaste de los equipos de carga'
    ],
    correctIndex: 0,
    explanation: 'Cada vez que se mueve un material innecesariamente, se consume tiempo y aumenta la probabilidad de dañarlo o extraviarlo.'
  },
  {
    category: 'transporte-movimiento',
    difficulty: 'media',
    question: 'Acomodar las piezas a una altura ergonómica y cerca de las manos del operador elimina principalmente el desperdicio de:',
    options: [
      'Movimiento',
      'Sobreproducción',
      'Sobreprocesamiento',
      'Talento no utilizado'
    ],
    correctIndex: 0,
    explanation: 'Una estación ergonómica evita estiramientos, giros y pasos innecesarios, reduciendo fatiga y desperdicio de Movimiento.'
  },
  {
    category: 'transporte-movimiento',
    difficulty: 'dificil',
    question: '¿Cuál es la diferencia clave entre el desperdicio de Transporte y el de Movimiento?',
    options: [
      'Transporte es mover materiales/productos; Movimiento es el desplazamiento o esfuerzo innecesario de personas',
      'Transporte es solo en camión y Movimiento es en montacargas',
      'Son exactamente lo mismo, no hay diferencia técnica',
      'Movimiento se refiere únicamente a defectos de calidad'
    ],
    correctIndex: 0,
    explanation: 'Transporte involucra mover piezas, insumos o documentos; Movimiento se refiere a caminar, estirarse, buscar o girar innecesariamente.'
  },
  {
    category: 'transporte-movimiento',
    difficulty: 'dificil',
    question: '¿Qué herramienta visual de ingeniería se utiliza para mapear y cuantificar los recorridos innecesarios de personas o materiales en piso?',
    options: [
      'Diagrama de Espagueti (Spaghetti Chart)',
      'Gráfica de Pareto de costos financieros',
      'Organigrama corporativo',
      'Lista de asistencia semanal'
    ],
    correctIndex: 0,
    explanation: 'El Diagrama de Espagueti traza físicamente cada desplazamiento sobre el layout para evidenciar cruces, distancias y oportunidades de rediseño.'
  },
  {
    category: 'transporte-movimiento',
    difficulty: 'experto',
    question: '¿Por qué una celda de manufactura en forma de "U" con flujo de una pieza reduce simultáneamente Transporte y Movimiento?',
    options: [
      'Acerca estaciones consecutivas (minimiza traslado de WIP) y permite al operador atender entradas/salidas en pocos pasos y con balanceo flexible',
      'Permite acumular grandes lotes de inventario entre cada máquina',
      'Aumenta la distancia de seguridad para usar más montacargas',
      'Elimina la necesidad de calcular el Takt Time'
    ],
    correctIndex: 0,
    explanation: 'Las celdas en U acercan procesos secuenciales, eliminan acarreos largos y reducen el caminar del operador al cerrar el ciclo entrada-salida.'
  },
  {
    category: 'transporte-movimiento',
    difficulty: 'experto',
    question: 'Al diseñar el abastecimiento de materiales en línea, ¿cómo reduce el sistema "Mizusumashi" (tren logístico / water spider) los desperdicios de Transporte y Movimiento?',
    options: [
      'Consolida rutas estandarizadas en frecuencias fijas entregando en punto de uso (kits/supermercado), evitando viajes vacíos y que el operador abandone su estación',
      'Hace que cada operador vaya por sus propios materiales al almacén cada 15 minutos',
      'Envía una tarima semanal entera a cada estación sin importar el espacio',
      'Sustituye el control de calidad por transporte más rápido'
    ],
    correctIndex: 0,
    explanation: 'El Mizusumashi abastece cantidades pequeñas en rutas cíclicas estandarizadas, manteniendo a los operadores enfocados en trabajo de valor agregado.'
  },

  // ==================== 5. ESPERA Y SOBREPRODUCCIÓN (8 preguntas: 2 por nivel) ====================
  {
    category: 'espera-sobreproduccion',
    difficulty: 'facil',
    question: 'Un equipo se detiene 25 minutos porque aún no llega la aprobación o el material de la estación anterior. ¿Qué desperdicio es?',
    options: [
      'Espera',
      'Sobreprocesamiento',
      'Movimiento',
      'Defectos'
    ],
    correctIndex: 0,
    explanation: 'El tiempo ocioso de personas, máquinas o información esperando el siguiente paso es el desperdicio de Espera.'
  },
  {
    category: 'espera-sobreproduccion',
    difficulty: 'facil',
    question: 'Fabricar 500 piezas "para aprovechar la máquina" cuando el cliente solo pidió 200 es un ejemplo de:',
    options: [
      'Sobreproducción',
      'Espera',
      'Talento no utilizado',
      'Seiri'
    ],
    correctIndex: 0,
    explanation: 'Sobreproducción es fabricar más cantidad, más rápido o antes de lo que el cliente realmente solicita.'
  },
  {
    category: 'espera-sobreproduccion',
    difficulty: 'media',
    question: '¿Cuál de las siguientes situaciones es un ejemplo de desperdicio de Espera en oficina o administración?',
    options: [
      'Un reporte detenido varios días esperando una firma para continuar',
      'Imprimir un documento que nadie solicitó',
      'Guardar 10 cajas de clips vencidos',
      'Caminar a otra sala por una engrapadora'
    ],
    correctIndex: 0,
    explanation: 'Los desperdicios también existen en procesos administrativos: esperar firmas, correos o sistemas lentos es Espera.'
  },
  {
    category: 'espera-sobreproduccion',
    difficulty: 'media',
    question: 'Si una máquina produce piezas mucho más rápido de lo que la siguiente estación puede ensamblar, ¿qué desperdicio se genera primero?',
    options: [
      'Sobreproducción (y acumulación inmediata de inventario en proceso)',
      'Talento no utilizado',
      'Seiso (Limpiar)',
      'Falta de materia prima'
    ],
    correctIndex: 0,
    explanation: 'Producir por encima del ritmo de la estación siguiente crea sobreproducción y cuellos de botella con inventario acumulado.'
  },
  {
    category: 'espera-sobreproduccion',
    difficulty: 'dificil',
    question: '¿Por qué suele llamarse a la Sobreproducción "el padre de todos los desperdicios"?',
    options: [
      'Porque produce en exceso generando inventario extra, transporte, espacio ocupado, esperas y ocultando defectos de calidad',
      'Porque es el único desperdicio que ocurre en el turno nocturno',
      'Porque siempre reduce el tiempo de entrega al cliente',
      'Porque solo afecta al área de ventas y no a producción'
    ],
    correctIndex: 0,
    explanation: 'La sobreproducción dispara una reacción en cadena que crea casi todos los demás desperdicios y consume capital de trabajo.'
  },
  {
    category: 'espera-sobreproduccion',
    difficulty: 'dificil',
    question: '¿Qué ocurre con el flujo cuando hay un fuerte desbalanceo entre estaciones (una toma 15 s y la siguiente 45 s)?',
    options: [
      'La estación rápida genera espera o sobreproducción/WIP frente al cuello de botella de 45 s',
      'La línea entrega automáticamente una pieza cada 15 segundos',
      'Se eliminan por completo los tiempos muertos',
      'Las 5S dejan de ser necesarias en la línea'
    ],
    correctIndex: 0,
    explanation: 'El ritmo real de toda la línea lo dicta el cuello de botella; por eso se usa el gráfico Yamazumi para balancear cargas de trabajo.'
  },
  {
    category: 'espera-sobreproduccion',
    difficulty: 'experto',
    question: 'En ingeniería Lean, ¿qué relación debe existir entre el Tiempo de Ciclo (Cycle Time) y el Takt Time para evitar tanto Esperas/retrasos como Sobreproducción?',
    options: [
      'El Tiempo de Ciclo debe estar balanceado ligeramente por debajo del Takt Time y controlado mediante sistema Pull (jalar)',
      'El Tiempo de Ciclo debe ser siempre el doble del Takt Time',
      'El Tiempo de Ciclo debe ser lo más bajo posible empujando producción al 100% sin límite (Push)',
      'El Takt Time solo depende de la velocidad máxima de la máquina, no de la demanda'
    ],
    correctIndex: 0,
    explanation: 'Takt Time = Tiempo disponible / Demanda del cliente. Balancear el ciclo justo por debajo del Takt con sistema Pull sincroniza producción y demanda.'
  },
  {
    category: 'espera-sobreproduccion',
    difficulty: 'experto',
    question: '¿Qué herramienta Lean nivela el volumen y la mezcla de producción (evitando picos bruscos que causan sobreproducción y esperas)?',
    options: [
      'Heijunka (nivelación de la producción con lotes pequeños y secuencia nivelada)',
      'Producción en grandes lotes mensuales tipo Push',
      'Aumentar el tiempo extra todos los fines de semana',
      'Duplicar el almacén de producto terminado'
    ],
    correctIndex: 0,
    explanation: 'Heijunka elimina la variabilidad (Mura) y sobrecarga (Muri), permitiendo producir en lotes pequeños nivelados al ritmo real de demanda.'
  },

  // ==================== 6. INVENTARIO Y SOBREPROCESO (8 preguntas: 2 por nivel) ====================
  {
    category: 'inventario-sobreproceso',
    difficulty: 'facil',
    question: 'Tener exceso de materia prima, producto en proceso o terminado acumulado en pasillos y almacenes es desperdicio de:',
    options: [
      'Inventario',
      'Movimiento',
      'Espera',
      'Talento no utilizado'
    ],
    correctIndex: 0,
    explanation: 'El exceso de Inventario inmoviliza dinero, ocupa espacio, puede volverse obsoleto y oculta problemas del proceso.'
  },
  {
    category: 'inventario-sobreproceso',
    difficulty: 'facil',
    question: 'Imprimir y archivar en papel reportes que ya se consultan digitalmente y nadie lee es un ejemplo de:',
    options: [
      'Sobreprocesamiento',
      'Desperdicio de Espera',
      'Desperdicio de Movimiento',
      'Seiton (Ordenar)'
    ],
    correctIndex: 0,
    explanation: 'Realizar pasos o generar documentos que el cliente interno o externo no necesita ni valora es Sobreprocesamiento.'
  },
  {
    category: 'inventario-sobreproceso',
    difficulty: 'media',
    question: '¿Qué es el desperdicio de Sobreprocesamiento (o Sobreproceso)?',
    options: [
      'Hacer pasos extra, controles redundantes o acabados que el cliente no pide ni valora',
      'Producir menos piezas de las solicitadas',
      'Esperar a que arranque una máquina',
      'Ordenar las herramientas en un tablero'
    ],
    correctIndex: 0,
    explanation: 'Sobreprocesamiento es invertir más esfuerzo, precisión o pasos de los que realmente requiere el cliente.'
  },
  {
    category: 'inventario-sobreproceso',
    difficulty: 'media',
    question: 'Capturar los mismos datos en papel, luego en Excel y después en un sistema ERP sin necesidad es un ejemplo de:',
    options: [
      'Sobreprocesamiento',
      'Transporte',
      'Inventario',
      'Espera'
    ],
    correctIndex: 0,
    explanation: 'La doble o triple captura de información es un caso típico de Sobreprocesamiento: consume tiempo sin agregar valor.'
  },
  {
    category: 'inventario-sobreproceso',
    difficulty: 'dificil',
    question: '¿Por qué el exceso de Inventario perjudica a la operación y la calidad?',
    options: [
      'Consume espacio y capital, genera riesgo de caducidad/daño y retrasa la detección de defectos en el lote',
      'Hace que los productos sean automáticamente más baratos',
      'Elimina la necesidad de mantenimiento preventivo',
      'Aumenta la velocidad de respuesta ante cambios de ingeniería'
    ],
    correctIndex: 0,
    explanation: 'Con mucho inventario entre procesos, un defecto se descubre demasiado tarde cuando ya hay cientos de piezas malas acumuladas.'
  },
  {
    category: 'inventario-sobreproceso',
    difficulty: 'dificil',
    question: 'Pulir una cara interna de una pieza que nadie ve y que no afecta su funcionamiento ni fue solicitada por el cliente es:',
    options: [
      'Sobreprocesamiento',
      'Defectos',
      'Movimiento',
      'Espera'
    ],
    correctIndex: 0,
    explanation: 'Superar tolerancias o acabados que el cliente no especificó ni paga agrega costo sin agregar valor.'
  },
  {
    category: 'inventario-sobreproceso',
    difficulty: 'experto',
    question: 'En la metáfora Lean del "Río y las Rocas", ¿qué representa bajar gradualmente el nivel de Inventario?',
    options: [
      'Exponer las "rocas" ocultas del proceso (paros, cambios lentos, defectos, desbalanceos) para resolverlas de raíz',
      'Aumentar el Lead Time del Value Stream Map',
      'Ocultar los problemas de proveedores mediante stock de seguridad infinito',
      'Reducir la necesidad de aplicar Kanban o FIFO'
    ],
    correctIndex: 0,
    explanation: 'El exceso de inventario tapa ineficiencias; reducirlo controladamente con FIFO/Kanban hace visibles los problemas reales para eliminarlos.'
  },
  {
    category: 'inventario-sobreproceso',
    difficulty: 'experto',
    question: 'Según la Ley de Little (Lead Time = WIP / Throughput), ¿qué efecto tiene reducir a la mitad el inventario en proceso (WIP) manteniendo el mismo ritmo de salida?',
    options: [
      'Reduce a la mitad el Lead Time (tiempo total de entrega), acelerando flujo y respuesta al cliente',
      'Duplica el tiempo de entrega al cliente',
      'No tiene ningún efecto sobre el Lead Time',
      'Obliga necesariamente a reducir a la mitad la capacidad de la planta'
    ],
    correctIndex: 0,
    explanation: 'La Ley de Little demuestra matemáticamente que el exceso de WIP alarga directamente el Lead Time; controlar el WIP acelera la entrega.'
  },

  // ==================== 7. DEFECTOS Y TALENTO (8 preguntas: 2 por nivel) ====================
  {
    category: 'defectos-talento',
    difficulty: 'facil',
    question: '¿En qué consiste el desperdicio de Defectos?',
    options: [
      'Productos o servicios con errores que requieren retrabajo, reparación o desecho (scrap)',
      'Usar checklists visuales en la línea',
      'Capacitar al personal en nuevas habilidades',
      'Mover materiales con montacargas'
    ],
    correctIndex: 0,
    explanation: 'Cada defecto desperdicia materiales, tiempo de máquina y mano de obra al tener que corregir o tirar lo mal hecho.'
  },
  {
    category: 'defectos-talento',
    difficulty: 'facil',
    question: '¿Qué significa el octavo desperdicio: "Talento no utilizado"?',
    options: [
      'No aprovechar el conocimiento, ideas, experiencia y creatividad de las personas del equipo',
      'No contratar actores para la posada navideña',
      'Tener máquinas apagadas en fin de semana',
      'Dejar inventario sin etiquetar'
    ],
    correctIndex: 0,
    explanation: 'El personal que realiza el trabajo diario conoce mejor los problemas; ignorar sus ideas desperdicia un gran potencial de mejora.'
  },
  {
    category: 'defectos-talento',
    difficulty: 'media',
    question: 'Un operador propone una idea sencilla para evitar un error repetitivo, pero nadie la escucha ni la evalúa. ¿Qué desperdicio ocurre?',
    options: [
      'Talento no utilizado',
      'Transporte',
      'Sobreproducción',
      'Inventario'
    ],
    correctIndex: 0,
    explanation: 'Desaprovechar propuestas de mejora del equipo es el ejemplo más claro de Talento no utilizado.'
  },
  {
    category: 'defectos-talento',
    difficulty: 'media',
    question: 'Tener que desarmar y volver a ensamblar 30 unidades porque faltó un tornillo genera principalmente el desperdicio de:',
    options: [
      'Defectos (retrabajo)',
      'Seiton (Ordenar)',
      'Sobreproducción',
      'Transporte'
    ],
    correctIndex: 0,
    explanation: 'El retrabajo por errores de ensamble es desperdicio de Defectos; hacer bien las cosas a la primera lo evita.'
  },
  {
    category: 'defectos-talento',
    difficulty: 'dificil',
    question: '¿Qué herramienta Lean ayuda a prevenir el desperdicio de Defectos antes de que ocurran en la estación?',
    options: [
      'Poka-Yoke (dispositivos a prueba de error) y trabajo estandarizado',
      'Agregar tres inspecciones visuales manuales al final del embarque',
      'Aumentar el inventario de piezas de repuesto para retrabajo',
      'Trabajar más rápido sin revisar especificaciones'
    ],
    correctIndex: 0,
    explanation: 'Inspeccionar al final solo detecta lo ya dañado; Poka-Yoke impide que el error suceda o lo detiene en la fuente.'
  },
  {
    category: 'defectos-talento',
    difficulty: 'dificil',
    question: '¿Qué práctica combate directamente el desperdicio de "Talento no utilizado" en planta e ingeniería?',
    options: [
      'Matrices de habilidades (polivalencia), sistemas de ideas Kaizen y participación multidisciplinaria en el Gemba',
      'Centralizar todas las decisiones sin consultar a operadores ni técnicos',
      'Evitar la capacitación cruzada entre estaciones',
      'Medir solo piezas por hora sin retroalimentación del equipo'
    ],
    correctIndex: 0,
    explanation: 'Desarrollar polivalencia y canalizar las ideas del personal de piso multiplica la capacidad de mejora y resolución de problemas.'
  },
  {
    category: 'defectos-talento',
    difficulty: 'experto',
    question: '¿Qué principio del Sistema de Producción Toyota (TPS) combina automatización inteligente con parar la línea (Andon) para impedir el paso de defectos?',
    options: [
      'Jidoka (calidad en la fuente: detectar anormalidad, detener, corregir y eliminar causa raíz)',
      'Producción en masa sin detenciones para maximizar utilización',
      'Muestreo estadístico únicamente en auditoría de embarque',
      'Reprocesamiento fuera de línea en turno adicional'
    ],
    correctIndex: 0,
    explanation: 'Jidoka evita fabricar lotes defectuosos deteniendo el proceso al primer error ("no recibir, no hacer y no pasar defectos").'
  },
  {
    category: 'defectos-talento',
    difficulty: 'experto',
    question: 'Al diseñar un Poka-Yoke de ingeniería, ¿cuál es el nivel más efectivo para eliminar defectos?',
    options: [
      'Poka-Yoke de prevención (diseño físico que hace imposible ensamblar o procesar mal la pieza)',
      'Un cartel recordatorio escrito en texto pequeño',
      'Un correo electrónico semanal recordando tener cuidado',
      'Una inspección al 100% realizada al final de la semana'
    ],
    correctIndex: 0,
    explanation: 'El Poka-Yoke de prevención (por forma, pines guía, sensores de bloqueo) elimina la posibilidad del error humano en vez de depender de la memoria.'
  },

  // ==================== 8. RETO SORPRESA (8 preguntas: 2 por nivel) ====================
  {
    category: 'reto-navideno',
    difficulty: 'facil',
    question: '¿Cuántas "S" conforman la metodología japonesa de orden y limpieza que practicamos en planta?',
    options: [
      '5 (Seiri, Seiton, Seiso, Seiketsu y Shitsuke)',
      '3 (Solo clasificar, ordenar y limpiar)',
      '8 (Igual que los 8 desperdicios)',
      '12 (Una por cada mes del año)'
    ],
    correctIndex: 0,
    explanation: 'Las 5S son Seiri, Seiton, Seiso, Seiketsu y Shitsuke: un ciclo completo para mantener lugares de trabajo seguros y eficientes.'
  },
  {
    category: 'reto-navideno',
    difficulty: 'facil',
    question: '¿Cuántos son los desperdicios clásicos que busca eliminar la filosofía Lean?',
    options: [
      '8 desperdicios (DOWNTIME)',
      '2 desperdicios solamente',
      '15 desperdicios',
      '4 desperdicios'
    ],
    correctIndex: 0,
    explanation: 'Los 8 desperdicios son Defectos, Sobreproducción, Espera, Talento no utilizado, Transporte, Inventario, Movimiento y Sobreproceso.'
  },
  {
    category: 'reto-navideno',
    difficulty: 'media',
    question: 'En el taller de Santa, los duendes envuelven 200 regalos extra que ningún niño pidió y los apilan en el pasillo. ¿Qué dos desperdicios destacan?',
    options: [
      'Sobreproducción e Inventario',
      'Espera y Talento no utilizado',
      'Seiso y Seiketsu',
      'Defectos y Movimiento'
    ],
    correctIndex: 0,
    explanation: 'Hacer de más es Sobreproducción, y acumular esos regalos sobrantes en el pasillo genera Inventario innecesario.'
  },
  {
    category: 'reto-navideno',
    difficulty: 'media',
    question: '¿Cómo ayuda la metodología 5S a reducir los 8 desperdicios en el trabajo diario?',
    options: [
      'Elimina búsquedas (Movimiento), exceso de cosas (Inventario), fallas (Defectos) y tiempos muertos (Espera)',
      'Solo mejora la apariencia del área para tomar fotos',
      'Únicamente aplica al departamento de almacén',
      'Aumenta la cantidad de pasos innecesarios en cada proceso'
    ],
    correctIndex: 0,
    explanation: 'Las 5S son la base de Lean: un entorno clasificado, ordenado, limpio y estandarizado expone y elimina múltiples desperdicios.'
  },
  {
    category: 'reto-navideno',
    difficulty: 'dificil',
    question: '¿Qué palabra japonesa significa "desperdicio" o toda actividad que consume recursos sin agregar valor al cliente?',
    options: [
      'Muda',
      'Kaizen',
      'Gemba',
      'Kanban'
    ],
    correctIndex: 0,
    explanation: 'Muda significa desperdicio en japonés; identificar y eliminar Muda es la base del pensamiento Lean.'
  },
  {
    category: 'reto-navideno',
    difficulty: 'dificil',
    question: '¿Cuál es el acrónimo en inglés usado para recordar los 8 desperdicios (Defects, Overproduction, Waiting, Non-utilized talent...)?',
    options: [
      'DOWNTIME',
      'CHRISTMAS',
      'KAIZEN5S',
      'STANDARD'
    ],
    correctIndex: 0,
    explanation: 'DOWNTIME: Defectos, Sobreproducción, Espera, Talento no utilizado, Transporte, Inventario, Movimiento y Sobreproceso.'
  },
  {
    category: 'reto-navideno',
    difficulty: 'experto',
    question: 'En Lean Manufacturing se habla de las "3M": Muda, Mura y Muri. ¿Qué significa cada una?',
    options: [
      'Muda = Desperdicio, Mura = Variabilidad/desbalanceo, Muri = Sobrecarga de personas o equipos',
      'Muda = Orden, Mura = Limpieza, Muri = Disciplina',
      'Muda = Calidad, Mura = Costo, Muri = Entrega',
      'Muda = Inventario, Mura = Transporte, Muri = Movimiento'
    ],
    correctIndex: 0,
    explanation: 'Muchas veces Mura (variabilidad) y Muri (sobrecarga) son la causa raíz que genera Muda (los 8 desperdicios).'
  },
  {
    category: 'reto-navideno',
    difficulty: 'experto',
    question: 'Al mapear un Value Stream Map (VSM), ¿qué tres criterios deben cumplirse para que una actividad sea realmente "Valor Agregado" (VA)?',
    options: [
      'El cliente está dispuesto a pagar por ella, transforma físicamente o en información el producto/servicio y se hace bien a la primera',
      'La realiza un ingeniero, usa una máquina automática y dura menos de 1 minuto',
      'Está escrita en un procedimiento viejo, involucra transporte y pasa por dos inspecciones',
      'Consume electricidad, ocupa espacio en piso y genera inventario de respaldo'
    ],
    correctIndex: 0,
    explanation: 'Si una actividad no transforma el producto, no se hace bien a la primera o el cliente no pagaría por ella, es desperdicio (Muda) o necesario no-VA a minimizar.'
  }
];
