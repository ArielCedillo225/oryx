export const companyInfo = {
  name: 'OryxDev',
  founder: 'Michael Padilla',
  role: 'Founder & Full Stack Lead Developer',
  location: 'Cuenca, Ecuador · Remoto Global',
  email: 'contact@mikadifo.com',
  website: 'https://mikadifo.com',
  github: 'https://mikadifo.com',
}

export const heroMetrics = [
  {
    value: '5.0',
    suffix: '★',
    label: 'Calificación perfecta en reseñas verificadas de Upwork',
  },
  {
    value: '-90',
    suffix: '%',
    label: 'Monitoreo manual con red IoT en InduCafexporto',
  },
  {
    value: '-75',
    suffix: '%',
    label: 'Tiempo de procesamiento en pipelines ETL gubernamentales',
  },
  {
    value: '+40',
    suffix: '%',
    label: 'Mejora de experiencia UX en rediseño AddressHate / DHR',
  },
]

export const services = [
  {
    id: 'web-saas',
    title: 'Desarrollo Web & SaaS',
    description:
      'Aplicaciones web rápidas, escalables y responsivas con React, Next.js, Astro, Vue, Node.js y Golang.',
    icon: 'Code2',
  },
  {
    id: 'ecommerce-cms',
    title: 'E-Commerce & CMS Modernos',
    description:
      'Tiendas online a medida, paneles administrativos, gestión de pedidos e integración con Prismic, Firebase y WordPress.',
    icon: 'ShoppingBag',
  },
  {
    id: 'iot-cloud',
    title: 'IoT, Datos & Infraestructura Cloud',
    description:
      'Telemetría en tiempo real, visualización de datos, pipelines ETL, APIs RESTful y despliegues en AWS EC2 y Docker.',
    icon: 'Cpu',
  },
  {
    id: 'qa-ux',
    title: 'QA Engineering & UX/AI Testing',
    description:
      'Pruebas funcionales en Web, iOS, Android y Desktop, auditorías de usabilidad UX y validación de flujos con IA.',
    icon: 'ShieldCheck',
  },
]

export const techStack = [
  {
    group: 'Lenguajes',
    items: ['TypeScript', 'JavaScript', 'Python', 'Golang', 'Java', 'Dart', 'C++', 'HTML5', 'CSS3'],
  },
  {
    group: 'Frameworks & UI',
    items: ['React', 'Next.js', 'Astro', 'Vue', 'Angular', 'Node.js', 'Express.js', 'Spring Boot', 'Tailwind CSS', 'Flutter'],
  },
  {
    group: 'Datos & Cloud',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Firebase', 'Supabase', 'AWS EC2'],
  },
  {
    group: 'DevOps & Herramientas',
    items: ['Docker', 'GitHub Actions', 'Vercel', 'Prismic', 'Power Apps', 'Figma', 'Power BI', 'Grafana', 'QGIS'],
  },
]

export const projectCategories = [
  'Todos',
  'Web & SaaS',
  'E-Commerce',
  'IoT & Datos',
  'Gobierno & Enterprise',
  'Upwork Dev',
]

export const projects = [
  {
    id: 'inducafexporto-iot',
    title: 'Plataforma IoT & SaaS de Telemetría Cafetalera',
    client: 'InduCafexporto SAS',
    category: 'IoT & Datos',
    impact: '-90% monitoreo manual',
    summary:
      'Ecosistema completo de sensores IoT en tiempo real, aplicación web SaaS de visualización de telemetría y app móvil para gestión de cultivos.',
    highlights: [
      'Red de sensores IoT en tiempo real para plantaciones de café de especialidad, reduciendo el monitoreo manual en un 90%.',
      'Aplicación web SaaS para procesar y visualizar datos de telemetría, disminuyendo el uso de recursos en un 50%.',
      'Aplicación móvil para monitoreo de cultivos y enfermedades en campo, incrementando la eficiencia operativa en un 75%.',
    ],
    stack: ['IoT', 'SaaS Web App', 'Mobile App', 'Telemetría', 'Real-time Data'],
    links: [{ label: 'cafexporto.com', url: 'https://cafexporto.com/' }],
  },
  {
    id: 'addresshate-dhr',
    title: 'Rediseño Web & Arquitectura Prismic CMS',
    client: 'AddressHate & Digital Hate Review',
    category: 'Web & SaaS',
    impact: '+40% mejora UX',
    summary:
      'Rediseño integral y migración de arquitectura de contenidos sobre Prismic CMS para plataformas digitales de alto tráfico editorial.',
    highlights: [
      'Implementación completa de rediseño basado en Prismic CMS, elevando la experiencia de usuario (UX) en un 40%.',
      'Arquitectura modular optimizada para velocidad de carga, legibilidad y mantenimiento ágil por el equipo editorial.',
      'Diseño responsive adaptable a dispositivos móviles y escritorio.',
    ],
    stack: ['Prismic CMS', 'React', 'Tailwind CSS', 'UX Redesign'],
    links: [
      { label: 'addresshate.org', url: 'https://www.addresshate.org/' },
      { label: 'digitalhatereview.com', url: 'https://digitalhatereview.com/' },
    ],
  },
  {
    id: 'giftlabba-ecommerce',
    title: 'GiftLabBA — Plataforma E-Commerce Full Stack',
    client: 'GiftLabBA',
    category: 'E-Commerce',
    impact: 'Tienda + Admin Panel',
    summary:
      'Diseño y desarrollo de una plataforma e-commerce completa con catálogo interactivo, gestión de pedidos y panel administrativo en la nube.',
    highlights: [
      'Desarrollo de storefront responsivo con React, TypeScript y Tailwind CSS.',
      'Panel de administración para catálogo, inventario y seguimiento de órdenes en tiempo real.',
      'Integración con Firebase Storage para gestión multimedia segura y escalable.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase Storage'],
    links: [],
  },
  {
    id: 'moneymoon-tracker',
    title: 'MoneyMoon — Tracker Financiero Web',
    client: 'Proyecto Propio',
    category: 'Web & SaaS',
    impact: 'CSV + Backend Go',
    summary:
      'Aplicación web de control financiero personal con procesamiento automatizado de transacciones CSV y arquitectura backend de alto rendimiento.',
    highlights: [
      'Frontend ultrarrápido construido con Astro, TypeScript y Tailwind CSS.',
      'Servicios backend en Golang conectados a MongoDB para ingesta y análisis de movimientos CSV.',
      'Visualización clara de ingresos, egresos y categorización financiera.',
    ],
    stack: ['Astro', 'Golang', 'MongoDB', 'TypeScript', 'Tailwind CSS'],
    links: [],
  },
  {
    id: 'taurustech-gov',
    title: 'Portales Gubernamentales & Pipeline ETL',
    client: 'TaurusTech · GAD Cuenca & EMOV EP',
    category: 'Gobierno & Enterprise',
    impact: '-75% tiempo ETL',
    summary:
      'Modernización de portales institucionales, ingeniería de pipelines ETL para datos públicos y optimización de telefonía interna.',
    highlights: [
      'Actualización de CMS y rediseño de sitio web gubernamental, aumentando la eficiencia de gestión de contenido en un 30%.',
      'Ingeniería de pipeline ETL gubernamental que redujo el tiempo de procesamiento manual en un 75%.',
      'Configuración de sistema de telefonía interna con enrutamiento de llamadas (+25% eficiencia operativa).',
    ],
    stack: ['CMS', 'ETL Pipelines', 'Web Engineering', 'Telephony Systems'],
    links: [
      { label: 'cuenca.gob.ec', url: 'https://www.cuenca.gob.ec/' },
      { label: 'gmovep.gob.ec', url: 'https://www.gmovep.gob.ec/' },
    ],
  },
  {
    id: 'movement-vault',
    title: 'Dashboards Administrativos & Rebranding AWS',
    client: 'Movement Vault',
    category: 'Web & SaaS',
    impact: 'Despliegue AWS EC2',
    summary:
      'Conversión de sistemas de diseño en Figma hacia landing pages responsivas y paneles de administración desplegados en AWS EC2.',
    highlights: [
      'Maquetación pixel-perfect desde Figma a landing pages responsivas y dashboards administrativos.',
      'Despliegue y configuración de entornos de producción en AWS EC2.',
      'Ejecución del rebranding corporativo actualizando activos digitales e integrando servicios de terceros.',
    ],
    stack: ['AWS EC2', 'Figma UI', 'Admin Dashboards', 'Responsive Web'],
    links: [],
  },
  {
    id: 'interactive-estimate-system',
    title: 'Sistema Interactivo de Cotizaciones Web',
    client: 'Cliente Upwork (5.0★)',
    category: 'Upwork Dev',
    impact: '5.0★ Upwork',
    summary:
      'Aplicación web interactiva para representantes de ventas con búsqueda de direcciones y generación dinámica de estimaciones en tiempo real.',
    highlights: [
      'Flujo interactivo optimizado para velocidad y conversión en reuniones comerciales.',
      'Búsqueda de direcciones y cálculo dinámico de presupuestos directamente en el navegador.',
      'Calificado con 5.0★ en Upwork destacando estructura, velocidad y experiencia de usuario.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap'],
    links: [],
  },
  {
    id: 'hex-powerapps',
    title: 'Sistema Corporativo de Compras HEX',
    client: 'HEX',
    category: 'Gobierno & Enterprise',
    impact: '-30% procesamiento',
    summary:
      'Desarrollo de sistema empresarial de compras en Power Apps para digitalizar aprobaciones y acelerar flujos internos.',
    highlights: [
      'Digitalización del flujo completo de solicitudes y órdenes de compra corporativas.',
      'Reducción del 30% en tiempos de procesamiento operativo.',
      'Complementado con QA en flujos de IA (GoodUnited, -35% defectos) y rediseño móvil (Eazdrop).',
    ],
    stack: ['Power Apps', 'Workflow Automation', 'QA Testing', 'AI Workflows'],
    links: [],
  },
  {
    id: 'centrosur-apis',
    title: 'APIs RESTful & Curación de Datos',
    client: 'Empresa Eléctrica Regional Centro Sur',
    category: 'Gobierno & Enterprise',
    impact: 'Enterprise SQL APIs',
    summary:
      'Desarrollo de servicios RESTful y depuración estructural de bases de datos empresariales para el sector eléctrico regional.',
    highlights: [
      'Implementación de APIs RESTful para integración de sistemas internos.',
      'Limpieza, curación y normalización de conjuntos de datos empresariales en SQL.',
    ],
    stack: ['RESTful APIs', 'SQL', 'Data Curation'],
    links: [{ label: 'centrosur.gob.ec', url: 'https://www.centrosur.gob.ec/' }],
  },
]

export const upworkReviews = [
  {
    id: 'upwork-9',
    title: 'HTML Interactive Estimate System',
    contractType: 'Fixed-Price · Web App',
    rating: 5.0,
    quote:
      'Michael is on a completely different level... creates experiences... understands flow, structure, speed, and how everything ties together.',
    highlight:
      'Aplicación web a medida para representantes de ventas con búsqueda de direcciones y lanzamiento dinámico de cotizaciones interactivas.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap'],
  },
  {
    id: 'upwork-1',
    title: 'Easy Site Cleanup & Redesign',
    contractType: 'Fixed-Price · WordPress',
    rating: 5.0,
    quote:
      'Michael was 100% reliable and could actually complete the tasks... Super quick, communicative, and easy to work with.',
    highlight:
      'Actualización de analítica, integración de videos y enlaces de Discord, y correcciones de UI en páginas principales y de gaming.',
    skills: ['WordPress', 'Website Redesign', 'Theme Customization'],
  },
  {
    id: 'upwork-11',
    title: 'Video Game Testing — Puzzle Game on Steam',
    contractType: 'Fixed-Price · QA Engineering',
    rating: 5.0,
    quote:
      'Provided extremely detailed testing, with very fast turn around time, and a point by point breakdown... highly recommend!',
    highlight:
      'Reporte técnico punto por punto con recomendaciones específicas para refinar mecánicas de juego y balance en Steam.',
    skills: ['PC Game Testing', 'Steam Platform', 'Technical Reports'],
  },
  {
    id: 'upwork-12',
    title: 'Research Study: UX/UI for Health AI',
    contractType: 'Hourly · UX/AI Research',
    rating: 5.0,
    quote:
      'Michael brought up interesting UX/UI design ideas that will be very helpful for developing effective and safe future health AI systems.',
    highlight:
      'Evaluación de prototipos de IA (LLM) para salud, wireframing y recomendaciones de UX transparente y segura.',
    skills: ['AI-Assisted UX', 'UX Research', 'Prototyping'],
  },
  {
    id: 'upwork-6',
    title: 'Custom HTML Overlays in Streamlabs OBS',
    contractType: 'Hourly · Frontend Integration',
    rating: 5.0,
    quote:
      "Such a pleasant working experience with Michael! Will be back i'm sure with more help from him!",
    highlight:
      'Configuración y optimización de overlays web HTML/CSS personalizados dentro del entorno Streamlabs OBS.',
    skills: ['HTML/CSS', 'Streamlabs OBS', 'Overlay Integration'],
  },
  {
    id: 'upwork-3',
    title: 'Puzzle Solver & Analytical Research Task',
    contractType: 'Fixed-Price · Problem Solving',
    rating: 5.0,
    quote:
      'Michael was an absolute champion... highly accountable, a great communicator, and put 110% into giving the best work.',
    highlight:
      'Resolución rigurosa de conjuntos de problemas lógicos basados en patrones con alta precisión analítica.',
    skills: ['Logic & Patterns', 'Algebra', 'Analytical Problem Solving'],
  },
  {
    id: 'upwork-10',
    title: 'Mobile App Beta Tester (AI iOS App)',
    contractType: 'Hourly · Mobile QA',
    rating: 5.0,
    quote:
      'Michael delivered the task with the speed of light (literally). Very good work...',
    highlight:
      'Pruebas rápidas y retroalimentación cualitativa de usabilidad en aplicaciones móviles iOS impulsadas por IA.',
    skills: ['iOS Testing', 'User Flow Feedback', 'Screen Recording'],
  },
  {
    id: 'upwork-8',
    title: 'Online Store UX Tester',
    contractType: 'Fixed-Price · E-Commerce QA',
    rating: 5.0,
    quote:
      'Michael is a great guy, easy to work with and he replies very fast!',
    highlight:
      'Auditoría rápida de interfaz de tienda online e interacciones de soporte al cliente.',
    skills: ['E-commerce UX', 'Customer Service QA'],
  },
  {
    id: 'upwork-4',
    title: 'Desktop Application Tester — PDF Tool',
    contractType: 'Fixed-Price · Desktop QA',
    rating: 5.0,
    quote: 'Great working with Michael.',
    highlight:
      'Pruebas multiplataforma en software PDF con formularios complejos y archivos grandes, reportando issues detallados en GitHub con logs y evidencia.',
    skills: ['Desktop QA', 'GitHub Issues', 'Edge-case Testing'],
  },
  {
    id: 'upwork-2',
    title: 'QA Tester for Social App',
    contractType: 'Hourly · Mobile QA (iOS & Android)',
    rating: null,
    quote: null,
    highlight:
      'Sesiones diarias de 2 horas ejecutando QA funcional y de usabilidad continua para una plataforma social en iOS y Android.',
    skills: ['Mobile QA', 'iOS & Android', 'Manual Testing'],
  },
  {
    id: 'upwork-7',
    title: 'Language Platform Usability & UX Tester',
    contractType: 'Fixed-Price · UX & Functional QA',
    rating: null,
    quote: null,
    highlight:
      'Evaluación end-to-end del recorrido de usuario (onboarding, lecciones y ejercicios) con reportes estructurados de fricción UX.',
    skills: ['Usability Testing', 'Functional QA', 'Friction Analysis'],
  },
  {
    id: 'upwork-5',
    title: 'Mobile App Beta Tester (TestFlight)',
    contractType: 'Fixed-Price · iOS Beta QA',
    rating: null,
    quote: null,
    highlight:
      'Instalación en iOS vía TestFlight, navegación de flujos, grabación de sesiones y entregas de mejoras accionables de experiencia.',
    skills: ['TestFlight', 'iOS Testing', 'User Feedback'],
  },
]

export const experienceTimeline = [
  {
    role: 'Full Stack Lead Developer & IT Specialist',
    org: 'InduCafexporto SAS · Cuenca, Ecuador',
    period: 'Nov 2024 – Presente',
    bullets: [
      'Arquitectura de red IoT en tiempo real (-90% monitoreo manual).',
      'Plataforma SaaS web de telemetría (-50% uso de recursos) y app móvil de cultivos (+75% eficiencia).',
    ],
  },
  {
    role: 'Freelance Software Engineer & Web Developer',
    org: 'OryxDev / Upwork · Remoto Global',
    period: 'Abr 2022 – Presente',
    bullets: [
      'Rediseño Prismic para AddressHate/DHR (+40% UX) y e-commerce completo para GiftLabBA.',
      'Sistema de compras Power Apps para HEX (-30% tiempo) y QA en flujos AI de GoodUnited (-35% defectos).',
    ],
  },
  {
    role: 'Full-Stack Engineer Intern',
    org: 'Movement Vault · Remoto',
    period: 'Mar 2025 – Feb 2026',
    bullets: [
      'Conversión de diseños Figma a landing pages responsivas y admin dashboards en AWS EC2.',
      'Ejecución de rebranding e integración de servicios externos.',
    ],
  },
  {
    role: 'Full Stack Developer & Hardware Specialist',
    org: 'TaurusTech · Cuenca, Ecuador',
    period: 'Feb 2025 – Dic 2025',
    bullets: [
      'Actualización de CMS y sitios gubernamentales (+30% eficiencia) y pipeline ETL (-75% procesamiento manual).',
      'Configuración de telefonía interna con enrutamiento (+25% eficiencia operativa).',
    ],
  },
]

export const honors = [
  'Valedictorian (2025)',
  "Dean's List (2023 – 2025)",
  'Academic Excellence Awards (2016 – 2023)',
  'FabLab: Agendamiento 3D & Órtesis de bajo costo',
]
