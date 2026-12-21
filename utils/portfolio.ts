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

function view(
  file: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
) {
  return { src: "/proyectos/" + file, width, height, alt, caption }
}

export type ProjectImage = ReturnType<typeof view>

export const projects = [
  {
    slug: "lavepresto",
    name: "LavePresto",
    accent: "#c0dafa",
    category: "Sistema de gestión",
    title: "Software para una lavandería con varios locales",
    description:
      "Cómo desarrollo el sistema de gestión de LavePresto para registrar prendas, cobros y entregas entre sucursales de una lavandería.",
    summary:
      "El equipo registra cada prenda, consulta los abonos y sabe en qué local entregarla.",
    stack: ["Nuxt", "TypeScript", "Prisma", "PostgreSQL"],
    gallery: [
      view(
        "lavepresto-erp.webp",
        1280,
        720,
        "Panel de LavePresto con las órdenes, los ingresos y los cobros por sucursal",
        "Resumen de una sucursal de demostración con datos de prueba.",
      ),
      view(
        "catalogo.webp",
        1280,
        720,
        "Catálogo de LavePresto con prendas agrupadas por categoría",
        "Cada imagen ayuda al cliente a identificar la prenda que necesita lavar.",
      ),
      view(
        "lavepresto-pc.webp",
        1440,
        810,
        "Portada de la lavandería LavePresto con sus servicios y opciones de contacto",
        "Sitio público de la lavandería en una pantalla de escritorio.",
      ),
      view(
        "lavepresto-movil.webp",
        440,
        956,
        "Vista móvil del sitio de LavePresto con acceso al catálogo de prendas",
        "Consulta de servicios desde el teléfono.",
      ),
    ],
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
    accent: "#a5c9c8",
    category: "Aplicación Android",
    title: "Control de calidad en Android sin conexión",
    description:
      "Mi trabajo en Industrias Pesqueras Santa Priscila para registrar controles en campo y sincronizarlos con el ERP al recuperar la conexión.",
    summary:
      "Registro de controles de calidad en campo, incluso cuando el equipo se queda sin señal.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "Retrofit"],
    gallery: [
      view(
        "santa-planta.webp",
        660,
        1434,
        "Recreación del menú de controles de calidad en Android con registros pendientes",
        "Selección de controles en planta. Recreación con datos de prueba.",
      ),
      view(
        "santa-envios.webp",
        660,
        1434,
        "Recreación de la lista de inspecciones enviadas y pendientes de sincronización",
        "Seguimiento de los envíos. Recreación con registros ficticios.",
      ),
    ],
    challenge:
      "Un control de calidad ocurre en un momento concreto. Si en ese momento se pierde la señal, esperar a que vuelva la red rompe el ritmo del equipo y obliga a anotar información por separado.",
    role: "Como parte del equipo de Industrias Pesqueras Santa Priscila desarrollo aplicaciones Android y funcionalidades del ERP. Las imágenes recrean el proceso con datos de prueba para proteger la información de la empresa.",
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
    slug: "valmio",
    name: "Valmio",
    accent: "#bdd69f",
    category: "Prototipos con IA",
    title: "Un editor para probar una idea antes de programarla",
    description:
      "Así funciona Valmio, mi editor para diseñar interfaces con ayuda de IA, conectar pantallas y compartir un prototipo interactivo.",
    summary:
      "De una conversación a un prototipo que tu equipo puede recorrer y comentar.",
    stack: ["Nuxt", "TypeScript", "Vue Flow", "Drizzle"],
    gallery: [
      view(
        "valmio.webp",
        1440,
        810,
        "Recreación de Valmio con tres pantallas conectadas de una billetera móvil ficticia",
        "Prototipo de una transferencia con datos ficticios. Las flechas indican qué ocurre al tocar cada botón.",
      ),
      view(
        "valmio-editor.webp",
        1440,
        810,
        "Editor de Valmio con el campo Observaciones seleccionado y sus propiedades a la derecha",
        "Edición del texto de un formulario en la demostración de Valmio.",
      ),
    ],
    challenge:
      "Un dibujo de la pantalla de pago deja preguntas abiertas. ¿Dónde se confirma el importe? ¿Qué ve la persona después de pulsar el botón? Quería poder probar esos pasos con el equipo antes de desarrollar la aplicación.",
    role: "Desarrollé el editor visual de Valmio para convertir una descripción o una imagen de referencia en pantallas que se pueden editar, conectar y probar.",
    steps: [
      [
        "Proponer una pantalla",
        "El asistente prepara una propuesta a partir de una conversación. El editor comprueba que los componentes se puedan representar antes de añadirlos al lienzo.",
      ],
      [
        "Enlazar acciones",
        "Al seleccionar un botón se indica qué pantalla debe abrir. Así se puede recorrer una operación completa y corregir los pasos que falten.",
      ],
      [
        "Compartir una prueba",
        "Un enlace de solo lectura permite revisar el prototipo sin dar acceso al chat ni a las referencias privadas del proyecto.",
      ],
    ],
    takeaway:
      "Si estás validando una idea, cuéntame qué acción debería poder completar tu primer cliente. Podemos preparar un prototipo y probarlo con él antes de invertir en el desarrollo completo.",
    url: "https://www.bril.dev/proyectos/valmio/",
    link: "Ver Valmio en Briil",
    service: "automatizacion-e-ia",
  },
  {
    slug: "albion-rush",
    name: "Albion Rush",
    accent: "#e6c690",
    category: "Comparador de mercados",
    title: "Comparar precios y costos entre ciudades",
    description:
      "Cómo desarrollé Albion Rush para comparar precios de objetos en Albion Online y estimar el margen de cada ruta con impuestos y transporte.",
    summary:
      "Un comparador que reúne cotizaciones, impuestos y transporte para elegir una ruta en Albion Online.",
    stack: ["Next.js", "React", "TypeScript", "Drizzle"],
    gallery: [
      view(
        "albion-pc.webp",
        1440,
        810,
        "Página de Albion Rush con objetos del juego y acceso al comparador de mercados",
        "Vista de escritorio de la herramienta para jugadores de Albion Online.",
      ),
      view(
        "albion-movil.webp",
        440,
        956,
        "Portada de Albion Rush adaptada a una pantalla de teléfono",
        "Acceso a las herramientas del mercado desde el móvil.",
      ),
    ],
    challenge:
      "Comprar un objeto en una ciudad y venderlo en otra puede parecer rentable hasta sumar el impuesto y el viaje. También importa saber si el precio se registró hace unos minutos o hace días.",
    role: "Desarrollé la aplicación web de Albion Rush para que los jugadores puedan explorar precios de referencia y probar sus propios costos antes de mover el inventario.",
    steps: [
      [
        "Comparar ofertas",
        "La tabla reúne las órdenes de compra y de venta de cada objeto, las ciudades y la fecha de las cotizaciones.",
      ],
      [
        "Conservar la selección",
        "Al abrir una fila, el comparador recupera el objeto y las ciudades. Se puede cambiar el servidor o la calidad sin repetir la búsqueda.",
      ],
      [
        "Revisar el margen",
        "El jugador ajusta el impuesto y el costo de transporte para ver cuánto quedaría por unidad con esos precios de referencia.",
      ],
    ],
    takeaway:
      "Si comparas proveedores, podemos reunir los precios, la fecha de cada oferta y los gastos de entrega para que tu equipo vea el costo por unidad antes de comprar.",
    url: "https://albionrush.com/es",
    link: "Explorar Albion Rush",
    service: "software-a-medida",
  },
  {
    slug: "buscamina-competitivo",
    name: "Buscamina Competitivo",
    accent: "#ffa274",
    category: "Juego multijugador",
    title: "Un tablero compartido en tiempo real",
    description:
      "Cómo funciona Buscamina Competitivo, mi juego web con salas privadas, partidas en vivo y una clasificación semanal.",
    summary:
      "Partidas en línea con amigos, un tablero compartido y una clasificación semanal.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
    gallery: [
      view(
        "buscamina-pc.webp",
        1440,
        810,
        "Inicio de Buscamina Competitivo con el tablero, una mina y el botón naranja para jugar",
        "Acceso al juego multijugador desde el navegador de escritorio.",
      ),
      view(
        "buscamina-movil.webp",
        440,
        956,
        "Portada de Buscamina Competitivo en un teléfono",
        "En el teléfono se puede crear una sala privada, unirse con un código o buscar una partida pública.",
      ),
    ],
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
  {
    slug: "sudoku-competitivo",
    name: "Sudoku Competitivo",
    accent: "#c6b6ed",
    category: "Juego de lógica en línea",
    title: "Un mismo sudoku para competir entre amigos",
    description:
      "Cómo desarrollé Sudoku Competitivo, un juego web con práctica individual, salas de dos a ocho jugadores y cuentas compartidas con Buscamina.",
    summary:
      "Partidas de dos a ocho personas, práctica individual y una cuenta compartida con Buscamina.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Firebase Auth"],
    gallery: [
      view(
        "sudoku-inicio.jpg",
        1280,
        720,
        "Menú de Sudoku Competitivo para jugar en público, crear una sala, unirse o practicar",
        "El jugador puede crear una sala, aceptar una invitación o practicar a su ritmo.",
      ),
      view(
        "sudoku-practica.jpg",
        1280,
        720,
        "Tablero de práctica con cronómetro, casillas pendientes, notas y tienda de comodines",
        "Partida individual de dificultad media con los controles y la tienda a la vista.",
      ),
    ],
    challenge:
      "Todos empiezan con las mismas pistas, pero cada jugador necesita su propio tablero. Si alguien pierde la conexión, debe poder volver a su asiento y recuperar el avance sin ver las respuestas de sus rivales.",
    role: "Desarrollé el tablero de práctica, las salas multijugador y la integración con Firebase para que una misma cuenta sirva en Sudoku y Buscamina Competitivo.",
    steps: [
      [
        "Entrar en una partida",
        "El jugador puede practicar solo, buscar rivales de su nivel o compartir el código de una sala privada con sus amigos.",
      ],
      [
        "Separar el avance de cada jugador",
        "El servidor valida las jugadas, los puntos y los comodines. Las notas se quedan en el navegador y cada participante recibe su propio tablero.",
      ],
      [
        "Volver a la sala",
        "Al iniciar sesión, el jugador puede recuperar su lugar desde otro dispositivo. El acceso usa la cuenta que ya tiene en Buscamina.",
      ],
    ],
    takeaway:
      "Si ya tienes una aplicación y vas a lanzar otra, podemos estudiar cómo compartir el inicio de sesión y mantener separados los datos y permisos de cada producto.",
    url: "https://sudoku-competitivo.vercel.app/",
    link: "Jugar Sudoku Competitivo",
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
    example: "valmio",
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
