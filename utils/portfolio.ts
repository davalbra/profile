export const profile = {
  name: "David Bravo",
  alias: "davalbra",
  role: "Programador independiente",
  city: "Guayaquil",
  country: "Ecuador",
  origin: "https://www.davalbra.cloud",
  email: "alvrobravo@gmail.com",
  github: "https://github.com/davalbra",
  linkedin: "https://www.linkedin.com/in/alvarobravo/",
}

export const projects = [
  {
    slug: "lavepresto",
    name: "LavePresto",
    category: "Sistema de gestión",
    title: "Software para una lavandería con varios locales",
    description:
      "Cómo desarrollo el sistema de gestión de LavePresto para registrar prendas, cobros y entregas entre sucursales de una lavandería.",
    summary:
      "Pedidos, prendas y caja en un mismo sistema para una lavandería con varios locales.",
    stack: ["Nuxt", "TypeScript", "Prisma", "PostgreSQL"],
    challenge:
      "Una persona trae una funda de ropa y un edredón. La ropa se pesa, el edredón se cobra por unidad y cada parte puede quedar lista en una fecha distinta. El personal necesita saber qué recibió, dónde está y cuánto queda por cobrar.",
    role: "Trabajo en el sistema de gestión de LavePresto. Desarrollo las pantallas que usa el personal y la lógica que conecta las órdenes con los pagos y los locales.",
    steps: [
      [
        "Recepción",
        "La orden reúne los artículos y su forma de cobro. El equipo puede adjuntar fotos del estado de una prenda y encontrar el pedido con el código QR del comprobante.",
      ],
      [
        "Producción y retiro",
        "Distingo el estado de la prenda del local donde está disponible. Una pieza puede estar lavada y todavía ir de camino al punto de entrega.",
      ],
      [
        "Caja por turno",
        "Si el cliente deja un abono y paga el saldo otro día, ambos movimientos corresponden a una misma orden. Cada turno necesita cuadrar el dinero que recibió.",
      ],
    ],
    takeaway:
      "Si llevas pedidos en varias hojas, enséñame cómo registras una venta completa, desde el primer abono hasta la entrega. Ese recorrido sirve para decidir qué parte conviene digitalizar primero.",
    url: "https://www.lavepresto.com/",
    link: "Ver el sitio de LavePresto",
    service: "software-a-medida",
  },
  {
    slug: "control-de-calidad",
    name: "Santa Priscila",
    category: "Aplicación Android",
    title: "Control de calidad en Android sin conexión",
    description:
      "Mi trabajo en Industrias Pesqueras Santa Priscila para registrar controles en campo y sincronizarlos con el ERP al recuperar la conexión.",
    summary:
      "Registro de controles de calidad en campo, incluso cuando el equipo se queda sin señal.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "Retrofit"],
    challenge:
      "Un control de calidad ocurre en un momento concreto. Si en ese momento se pierde la señal, esperar a que vuelva la red rompe el ritmo del equipo y obliga a anotar información por separado.",
    role: "Como parte del equipo de Industrias Pesqueras Santa Priscila desarrollo aplicaciones Android y funcionalidades del ERP. Aquí explico el flujo general, sin mostrar registros ni pantallas internas.",
    steps: [
      [
        "Captura en campo",
        "Construyo formularios con Kotlin y Jetpack Compose para que el personal registre la información desde su dispositivo Android.",
      ],
      [
        "Guardado local",
        "Uso Room para conservar los datos en el dispositivo. Terminar un registro y entregarlo al servidor son dos pasos distintos.",
      ],
      [
        "Sincronización",
        "Cuando hay conexión, la aplicación usa Retrofit para enviar la información a la API del sistema de gestión.",
      ],
    ],
    takeaway:
      "Para un proyecto de campo empezaría con un formulario real y una prueba en modo avión. El equipo debe poder cerrar la app, volver a abrirla y recuperar el trabajo antes de enviarlo.",
    url: "https://www.bril.dev/proyectos/control-de-calidad/",
    link: "Leer el caso en Briil",
    service: "aplicaciones-android",
  },
  {
    slug: "buscamina-competitivo",
    name: "Buscamina Competitivo",
    category: "Juego multijugador",
    title: "Un tablero compartido en tiempo real",
    description:
      "Cómo funciona Buscamina Competitivo, mi juego web con salas privadas, partidas en vivo y una clasificación semanal.",
    summary:
      "Partidas en línea con amigos, un tablero compartido y una clasificación semanal.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
    challenge:
      "Dos jugadores pueden marcar la misma mina casi al mismo tiempo. Si cada navegador se asignara el punto por separado, las puntuaciones dejarían de coincidir.",
    role: "Desarrollé Buscamina Competitivo como proyecto propio. Trabajé en las reglas del juego, la creación de salas y la actualización del tablero entre jugadores.",
    steps: [
      [
        "Una sala para cada partida",
        "Cada jugador elige un alias y puede entrar a una partida pública o compartir una sala privada con amigos.",
      ],
      [
        "Una sola puntuación",
        "El servidor valida las acciones y guarda el estado de la partida en PostgreSQL. Los navegadores muestran la puntuación que confirma el servidor.",
      ],
      [
        "Actualizaciones en vivo",
        "Redis y WebSockets permiten avisar a los demás participantes cuando cambia la partida, aunque estén conectados a instancias distintas.",
      ],
    ],
    takeaway:
      "Este mismo problema aparece en un sistema de reservas cuando dos personas intentan ocupar el último cupo. La decisión debe tomarse una sola vez y comunicarse a todos los usuarios.",
    url: "https://buscaminacompetitivo.com/",
    link: "Jugar Buscamina Competitivo",
    service: "software-a-medida",
  },
]

export const services = [
  {
    slug: "software-a-medida",
    name: "Software web a medida",
    title: "Desarrollo de software a medida en Ecuador",
    description:
      "Desarrollo sistemas web para gestionar pedidos, inventario, caja y reportes. Trabajo desde Guayaquil con negocios de Ecuador y Latinoamérica.",
    summary:
      "Sistemas para organizar pedidos, inventario, cobros y reportes que hoy llevas en hojas de cálculo.",
    intro:
      "Si para confirmar un pedido tienes que revisar WhatsApp, una hoja de cálculo y la caja, puedo reunir ese recorrido en un sistema web que tu equipo use desde el navegador.",
    steps: [
      [
        "Elegimos un proceso",
        "Revisamos una operación completa con sus excepciones. Para una venta, por ejemplo, importa saber qué pasa si el cliente deja un abono o devuelve parte del pedido.",
      ],
      [
        "Construimos una primera versión",
        "Acordamos qué puede ver y hacer cada persona. Una primera entrega puede incluir registro de pedidos, consulta por cliente y reporte de cobros del día.",
      ],
      [
        "Probamos con tu equipo",
        "Usamos datos de ejemplo para comprobar totales, permisos y correcciones. Si ya tienes un sistema, reviso cómo conectar su API o importar los registros que necesitas.",
      ],
    ],
    takeaway:
      "Envíame un ejemplo sin datos personales del archivo que usas hoy, cuántas personas lo actualizan y qué tarea les lleva más tiempo. Así puedo estimar el alcance de la primera entrega.",
    example: "lavepresto",
  },
  {
    slug: "aplicaciones-android",
    name: "Aplicaciones Android",
    title: "Desarrollo de aplicaciones Android sin conexión",
    description:
      "Creo apps Android para inspecciones, visitas y captura de información en campo, con almacenamiento local y sincronización con tu sistema.",
    summary:
      "Apps para registrar visitas, inspecciones y entregas en campo, con o sin conexión a internet.",
    intro:
      "Desarrollo apps Android para equipos que trabajan en bodegas, fincas o rutas con cobertura irregular. El objetivo es poder terminar la visita aunque el teléfono pierda la conexión.",
    steps: [
      [
        "Definimos qué debe funcionar sin señal",
        "Identificamos qué catálogos se necesitan en el teléfono y qué datos se capturan durante la visita. Una foto, una medición y una firma tienen requisitos distintos.",
      ],
      [
        "Separamos guardar de enviar",
        "Diseño el formulario y el almacenamiento en el dispositivo para distinguir lo pendiente de lo que el servidor ya recibió.",
      ],
      [
        "Probamos la vuelta a la red",
        "Revisamos qué sucede si cierras la aplicación, reintentas un envío o editas un registro desde otro equipo. Las reglas de sincronización se acuerdan antes de publicar.",
      ],
    ],
    takeaway:
      "Cuéntame qué modelos de teléfono usa el equipo, cuánto tiempo suele quedarse sin señal y en qué sistema deben terminar los registros.",
    example: "control-de-calidad",
  },
  {
    slug: "automatizacion-e-ia",
    name: "Automatización e IA",
    title: "Automatización con n8n, WhatsApp e IA",
    description:
      "Conecto WhatsApp Business, APIs y sistemas internos con n8n. Diseño automatizaciones y asistentes para consultar documentos de tu negocio.",
    summary:
      "Conexiones entre WhatsApp Business, tus herramientas y asistentes que consultan documentos.",
    intro:
      "Puedo conectar una consulta que llega por WhatsApp con tu sistema de pedidos. Si el dato ya está en una base, lo consulto directamente. Para buscar en manuales o interpretar texto libre, podemos añadir IA.",
    steps: [
      [
        "Delimitamos una tarea repetitiva",
        "Por ejemplo, responder si un pedido está listo. Definimos quién puede consultar cada dato y qué hacer cuando falta una referencia.",
      ],
      [
        "Conectamos las herramientas",
        "Uso n8n, webhooks y APIs para coordinar los pasos. Para consultas sobre documentación puedo integrar búsqueda semántica con PostgreSQL y pgvector.",
      ],
      [
        "Medimos los resultados",
        "Con ejemplos anonimizados revisamos respuestas correctas, derivaciones a una persona y costo por consulta. Las acciones que requieren aprobación quedan en manos del equipo.",
      ],
    ],
    takeaway:
      "Envíame tres ejemplos de consultas frecuentes sin datos de clientes, las herramientas que utilizas y el volumen aproximado por mes. Podemos comparar el esfuerzo de integración con el trabajo manual actual.",
    example: null,
  },
]

export function projectEmail(subject = "un proyecto") {
  const message =
    "Hola, David.\n\nQuiero hablar contigo sobre " +
    subject +
    ".\n\nMi negocio se dedica a…\nHoy necesito resolver…\nEl plazo que tengo en mente es…"
  return (
    "mailto:" +
    profile.email +
    "?subject=" +
    encodeURIComponent("Consulta sobre " + subject) +
    "&body=" +
    encodeURIComponent(message)
  )
}
