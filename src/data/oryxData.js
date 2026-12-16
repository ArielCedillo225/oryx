export const companyInfo = {
  name: 'OryxDev',
  founder: 'Michael Padilla',
  role: 'Founder & Full Stack Lead Developer',
  location: 'Cuenca, Ecuador · Global Remote',
  email: 'contact@mikadifo.com',
  website: 'https://mikadifo.com',
  github: 'https://mikadifo.com',
}

export const heroMetrics = [
  {
    value: '5.0',
    suffix: '★',
    label: 'Perfect rating across verified Upwork reviews',
  },
  {
    value: '-90',
    suffix: '%',
    label: 'Manual monitoring reduced via IoT network at InduCafexporto',
  },
  {
    value: '-75',
    suffix: '%',
    label: 'Processing time cut in government ETL pipelines',
  },
  {
    value: '+40',
    suffix: '%',
    label: 'UX improvement from AddressHate / DHR redesign',
  },
]

export const services = [
  {
    id: 'web-saas',
    title: 'Web & SaaS Development',
    description:
      'Fast, scalable, responsive web applications built with React, Next.js, Astro, Vue, and Node.js.',
    icon: 'Code2',
  },
  {
    id: 'ecommerce-cms',
    title: 'E-Commerce & Modern CMS',
    description:
      'Custom online stores, admin panels, order management, and integrations with Prismic, Firebase, and WordPress.',
    icon: 'ShoppingBag',
  },
  {
    id: 'iot-cloud',
    title: 'IoT, Data & Cloud Infrastructure',
    description:
      'Real-time telemetry, data visualization, ETL pipelines, RESTful APIs, and deployments on AWS EC2 and Docker.',
    icon: 'Cpu',
  },
  {
    id: 'qa-ux',
    title: 'QA Engineering & UX/AI Testing',
    description:
      'Functional testing across Web, iOS, Android, and Desktop, UX usability audits, and AI workflow validation.',
    icon: 'ShieldCheck',
  },
]

export const techStack = [
  {
    group: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Dart', 'C++', 'HTML5', 'CSS3'],
  },
  {
    group: 'Frameworks & UI',
    items: ['React', 'Next.js', 'Astro', 'Vue', 'Angular', 'Node.js', 'Express.js', 'Spring Boot', 'Tailwind CSS', 'Flutter'],
  },
  {
    group: 'Data & Cloud',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Firebase', 'Supabase', 'AWS EC2'],
  },
  {
    group: 'DevOps & Tools',
    items: ['Docker', 'GitHub Actions', 'Vercel', 'Prismic', 'Power Apps', 'Figma', 'Power BI', 'Grafana', 'QGIS'],
  },
]

export const projectCategories = [
  'All',
  'Web & SaaS',
  'E-Commerce',
  'IoT & Data',
  'Gov & Enterprise',
  'Upwork Dev',
]

export const projects = [
  {
    id: 'inducafexporto-iot',
    title: 'IoT & SaaS Coffee Telemetry Platform',
    client: 'InduCafexporto SAS',
    category: 'IoT & Data',
    impact: '-90% manual monitoring',
    summary:
      'End-to-end real-time IoT sensor ecosystem, SaaS telemetry web application, and mobile app for field crop management.',
    highlights: [
      'Real-time IoT sensor network for specialty coffee plantations, reducing manual monitoring by 90%.',
      'SaaS web application to process and visualize telemetry data, cutting resource usage by 50%.',
      'Mobile app for field crop and disease monitoring, boosting operational efficiency by 75%.',
    ],
    stack: ['IoT', 'SaaS Web App', 'Mobile App', 'Telemetry', 'Real-time Data'],
    links: [{ label: 'cafexporto.com', url: 'https://cafexporto.com/' }],
  },
  {
    id: 'addresshate-dhr',
    title: 'Web Redesign & Prismic CMS Architecture',
    client: 'AddressHate & Digital Hate Review',
    category: 'Web & SaaS',
    impact: '+40% UX improvement',
    summary:
      'Full redesign and content architecture migration onto Prismic CMS for high-traffic editorial digital platforms.',
    highlights: [
      'Complete Prismic CMS redesign implementation, lifting user experience (UX) by 40%.',
      'Modular architecture optimized for load speed, readability, and agile editorial maintenance.',
      'Responsive design tailored seamlessly for both mobile and desktop devices.',
    ],
    stack: ['Prismic CMS', 'React', 'Tailwind CSS', 'UX Redesign'],
    links: [
      { label: 'addresshate.org', url: 'https://www.addresshate.org/' },
      { label: 'digitalhatereview.com', url: 'https://digitalhatereview.com/' },
    ],
  },
  {
    id: 'giftlabba-ecommerce',
    title: 'GiftLabBA — Full Stack E-Commerce Platform',
    client: 'GiftLabBA',
    category: 'E-Commerce',
    impact: 'Storefront + Admin Panel',
    summary:
      'Design and development of a complete e-commerce platform featuring an interactive catalog, order management, and cloud admin dashboard.',
    highlights: [
      'Responsive storefront built with React, TypeScript, and Tailwind CSS.',
      'Admin panel for real-time catalog, inventory, and order tracking.',
      'Firebase Storage integration for secure, scalable media management.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase Storage'],
    links: [],
  },
  {
    id: 'moneymoon-tracker',
    title: 'MoneyMoon — Personal Finance Web Tracker',
    client: 'In-House Project',
    category: 'Web & SaaS',
    impact: 'CSV + Go Backend',
    summary:
      'Personal finance tracking web application with automated CSV transaction processing and a high-performance backend architecture.',
    highlights: [
      'Ultra-fast frontend built with Astro, TypeScript, and Tailwind CSS.',
      'Golang backend services connected to MongoDB for CSV transaction ingestion and analysis.',
      'Clear visualization of income, expenses, and financial categorization.',
    ],
    stack: ['Astro', 'Golang', 'MongoDB', 'TypeScript', 'Tailwind CSS'],
    links: [],
  },
  {
    id: 'taurustech-gov',
    title: 'Government Portals & ETL Pipeline',
    client: 'TaurusTech · GAD Cuenca & EMOV EP',
    category: 'Gov & Enterprise',
    impact: '-75% ETL time',
    summary:
      'Modernization of institutional portals, ETL pipeline engineering for public data, and internal telephony optimization.',
    highlights: [
      'CMS upgrade and government website redesign, increasing content management efficiency by 30%.',
      'Government ETL pipeline engineering that reduced manual processing time by 75%.',
      'Internal telephony system configuration with smart call routing (+25% operational efficiency).',
    ],
    stack: ['CMS', 'ETL Pipelines', 'Web Engineering', 'Telephony Systems'],
    links: [
      { label: 'cuenca.gob.ec', url: 'https://www.cuenca.gob.ec/' },
      { label: 'gmovep.gob.ec', url: 'https://www.gmovep.gob.ec/' },
    ],
  },
  {
    id: 'movement-vault',
    title: 'Admin Dashboards & AWS Rebranding',
    client: 'Movement Vault',
    category: 'Web & SaaS',
    impact: 'AWS EC2 Deployment',
    summary:
      'Conversion of Figma design systems into responsive landing pages and admin dashboards deployed on AWS EC2.',
    highlights: [
      'Pixel-perfect implementation from Figma to responsive landing pages and admin dashboards.',
      'Production environment setup and deployment on AWS EC2.',
      'Corporate rebranding execution updating digital assets and integrating third-party services.',
    ],
    stack: ['AWS EC2', 'Figma UI', 'Admin Dashboards', 'Responsive Web'],
    links: [],
  },
  {
    id: 'interactive-estimate-system',
    title: 'Interactive Web Estimate System',
    client: 'Upwork Client (5.0★)',
    category: 'Upwork Dev',
    impact: '5.0★ Upwork',
    summary:
      'Interactive web application for sales reps featuring address lookup and real-time dynamic estimate generation.',
    highlights: [
      'Interactive workflow optimized for speed and conversion during sales calls.',
      'Address search and dynamic quote calculations directly in the browser.',
      'Rated 5.0★ on Upwork highlighting structure, speed, and user experience.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap'],
    links: [],
  },
  {
    id: 'hex-powerapps',
    title: 'HEX Enterprise Purchasing System',
    client: 'HEX',
    category: 'Gov & Enterprise',
    impact: '-30% processing time',
    summary:
      'Enterprise purchasing system built with Power Apps to digitize approvals and streamline internal workflows.',
    highlights: [
      'End-to-end digitization of corporate purchase requisitions and orders.',
      '30% reduction in operational processing time.',
      'Complemented by AI workflow QA (GoodUnited, -35% defects) and mobile redesign (Eazdrop).',
    ],
    stack: ['Power Apps', 'Workflow Automation', 'QA Testing', 'AI Workflows'],
    links: [],
  },
  {
    id: 'centrosur-apis',
    title: 'RESTful APIs & Data Curation',
    client: 'Empresa Eléctrica Regional Centro Sur',
    category: 'Gov & Enterprise',
    impact: 'Enterprise SQL APIs',
    summary:
      'Development of RESTful services and structural curation of enterprise databases for the regional electric utility.',
    highlights: [
      'Implementation of RESTful APIs for internal systems integration.',
      'Cleaning, curation, and normalization of enterprise SQL datasets.',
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
      'Custom web application for sales reps with address lookup and dynamic interactive quote generation.',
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
      'Analytics updates, video embeds, Discord link integrations, and UI fixes across main and gaming pages.',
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
      'Point-by-point technical QA report with targeted recommendations to refine gameplay mechanics and balance on Steam.',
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
      'Evaluation of healthcare AI (LLM) prototypes, wireframing, and recommendations for transparent, safe UX.',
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
      'Setup and optimization of custom HTML/CSS web overlays inside the Streamlabs OBS environment.',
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
      'Rigorous resolution of pattern-based logic problem sets with high analytical precision.',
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
      'Rapid testing and qualitative usability feedback for AI-powered iOS mobile applications.',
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
      'Rapid audit of online storefront UI and customer support interactions.',
    skills: ['E-commerce UX', 'Customer Service QA'],
  },
  {
    id: 'upwork-4',
    title: 'Desktop Application Tester — PDF Tool',
    contractType: 'Fixed-Price · Desktop QA',
    rating: 5.0,
    quote: 'Great working with Michael.',
    highlight:
      'Cross-platform testing of PDF software with complex forms and large files, filing detailed GitHub issues with logs and evidence.',
    skills: ['Desktop QA', 'GitHub Issues', 'Edge-case Testing'],
  },
  {
    id: 'upwork-2',
    title: 'QA Tester for Social App',
    contractType: 'Hourly · Mobile QA (iOS & Android)',
    rating: null,
    quote: null,
    highlight:
      'Daily 2-hour sessions executing continuous functional and usability QA for a social platform on iOS and Android.',
    skills: ['Mobile QA', 'iOS & Android', 'Manual Testing'],
  },
  {
    id: 'upwork-7',
    title: 'Language Platform Usability & UX Tester',
    contractType: 'Fixed-Price · UX & Functional QA',
    rating: null,
    quote: null,
    highlight:
      'End-to-end user journey evaluation (onboarding, lessons, and exercises) with structured UX friction reports.',
    skills: ['Usability Testing', 'Functional QA', 'Friction Analysis'],
  },
  {
    id: 'upwork-5',
    title: 'Mobile App Beta Tester (TestFlight)',
    contractType: 'Fixed-Price · iOS Beta QA',
    rating: null,
    quote: null,
    highlight:
      'iOS installation via TestFlight, flow navigation, session recordings, and actionable UX improvement reports.',
    skills: ['TestFlight', 'iOS Testing', 'User Feedback'],
  },
]

export const experienceTimeline = [
  {
    role: 'Full Stack Lead Developer & IT Specialist',
    org: 'InduCafexporto SAS · Cuenca, Ecuador',
    period: 'Nov 2024 – Present',
    bullets: [
      'Architected a real-time IoT sensor network (-90% manual monitoring).',
      'Built a SaaS telemetry web platform (-50% resource usage) and crop monitoring mobile app (+75% efficiency).',
    ],
  },
  {
    role: 'Freelance Software Engineer & Web Developer',
    org: 'OryxDev / Upwork · Global Remote',
    period: 'Apr 2022 – Present',
    bullets: [
      'Delivered Prismic redesign for AddressHate/DHR (+40% UX) and a full-stack e-commerce platform for GiftLabBA.',
      'Built Power Apps purchasing system for HEX (-30% time) and led AI workflow QA for GoodUnited (-35% defects).',
    ],
  },
  {
    role: 'Full-Stack Engineer Intern',
    org: 'Movement Vault · Remote',
    period: 'Mar 2025 – Feb 2026',
    bullets: [
      'Converted Figma designs into responsive landing pages and admin dashboards deployed on AWS EC2.',
      'Executed corporate rebranding and integrated third-party services.',
    ],
  },
  {
    role: 'Full Stack Developer & Hardware Specialist',
    org: 'TaurusTech · Cuenca, Ecuador',
    period: 'Feb 2025 – Dec 2025',
    bullets: [
      'Upgraded CMS and government websites (+30% efficiency) and engineered an ETL pipeline (-75% manual processing).',
      'Configured internal telephony with call routing (+25% operational efficiency).',
    ],
  },
]

export const honors = [
  'Valedictorian (2025)',
  "Dean's List (2023 – 2025)",
  'Academic Excellence Awards (2016 – 2023)',
  'FabLab: 3D Scheduling & Low-Cost Orthotics',
]
