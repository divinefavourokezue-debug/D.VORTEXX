import { Project, SkillCategory, ExperienceItem, ServiceItem } from '../types';
import aiscaPreview from '../assets/images/aisca_burkina_preview_1795795652111.jpg';
import chytessPreview from '../assets/images/chytess_preview_1795795652449.jpg';
import dimsPreview from '../assets/images/dims_gadgets_preview_1795797546760.jpg';
import wagaShopPreview from '../assets/images/waga_shop_real_preview_1795797918381.jpg';
import yamTvPreview from '../assets/images/yam_tv_real_preview_1795797919282.jpg';
import twoiServicePreview from '../assets/images/twoiservice_real_preview_1795797918876.jpg';
import vinneemPreview from '../assets/images/vinneem_real_preview_1795867148006.jpg';

export const FOUNDER_INFO = {
  fullName: 'Divine Favour Ugochukwu Okezue',
  preferredName: 'Divine Favour',
  companyName: 'D.VORTEXX',
  logoUrl: '/assets/aistudio/image_ab8a2f94.png',
  portraitUrl: 'https://cdn.corenexis.com/f/XxL3AtgFGf8.png',
  cvPortraitUrl: '/assets/aistudio/founder_cv_portrait.jpg',
  officialTagline: 'CRAFTED FOR THE FUTURE.',
  slogan: 'CRAFTED FOR THE FUTURE. BUILT BY DIVINE FAVOUR.',
  secondarySlogan: 'Engineering digital experiences. Building useful applications. Turning ideas into reality.',
  location: 'Ouagadougou, Burkina Faso',
  email: 'divinefavourokezue@gmail.com',
  phone: '+226 66 31 72 45',
  github: 'https://github.com/divinefavourokezue-debug',
  titles: [
    'Founder & Full-Stack Software Engineer',
    'React & TypeScript Web Developer',
    '3D WebGL & PWA Architect',
    'SaaS & Mobile Solutions Engineer',
  ],
  summary:
    'Founder of D.VORTEXX and Full-Stack Software Engineer who began building software in 2022, bringing 4+ years of hands-on experience designing, engineering, and deploying production web platforms, Progressive Web Apps (PWAs), multi-role SaaS architectures, 3D interactive storefronts, and client digital solutions across West Africa. Proven track record shipping 7+ live web & SaaS applications—spanning hierarchical property management & rent ledgers (VinNeem), multi-city WhatsApp marketplaces, bilingual FR/EN corporate & news portals, luxury 3D WebGL e-commerce, and IT hardware platforms—powered by React, TypeScript, Node.js, Firebase/Firestore, and Gemini AI.',
  philosophy:
    'Software engineering is not just about writing code—it is about creating clean, accessible, resilient tools that solve real human and business challenges with precision and elegance.',
  futureGoals: [
    'Expand D.VORTEXX into a globally recognized technology innovation hub delivering high-impact SaaS and mobile applications.',
    'Pioneer accessible AI-powered digital tools tailored for African enterprises and international creators.',
    'Continuously engineer software solutions that optimize workflows, connectivity, and digital infrastructure.',
  ],
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'waga-shop',
    title: 'WAGA SHOP',
    subtitle: 'Burkina Faso 1-Click WhatsApp Marketplace PWA',
    category: 'web',
    status: 'Live',
    featured: true,
    year: '2024–Present',
    link: 'https://wagashop.onrender.com',
    image: wagaShopPreview,
    overview:
      'WAGA SHOP ("Le Marché Digital N°1 à Ouagadougou") is a full-stack Progressive Web App (PWA) marketplace enabling buyers and sellers across 15 cities in Burkina Faso to trade commission-free through instant 1-click WhatsApp ordering.',
    problem:
      'Local merchants, artisans, and service providers across Burkina Faso face high e-commerce commission fees and complex online payment barriers that prevent rapid digital commerce.',
    solution:
      'Engineered an installable FR/EN marketplace PWA backed by Firebase & Firestore—featuring WAGA Stories (24h seller promos), city & category filtering, shareable merchant storefronts, and frictionless FCFA WhatsApp checkout.',
    features: [
      'Installable Progressive Web App (PWA) with Light & Dark mode and crimson brand theme',
      '24-hour WAGA Stories, WAGA Picks, New Sellers showcase, and Digital Services hub',
      'Multi-city filtering across 15 Burkinabè cities (Ouagadougou, Bobo-Dioulasso, Koudougou, etc.)',
      'Shareable merchant shop links ("Partager ma Boutique"), saved favorites, and seller dashboard',
      'Direct 1-click WhatsApp buyer-to-seller ordering in FCFA with zero middleman commission',
    ],
    techStack: ['React', 'TypeScript', 'React Router', 'Firebase / Firestore', 'PWA & Service Workers', 'IndexedDB', 'Tailwind CSS', 'WhatsApp Integration'],
    contributions: [
      'Architected the full-stack PWA marketplace and real-time Firestore product/story catalog.',
      'Built seller onboarding, 24h WAGA Stories, saved favorites, and shareable shop links.',
      'Implemented bilingual FR/EN navigation, dark/light themes, and multi-city search filters.',
      'Integrated direct 1-click WhatsApp commerce workflows and deployed on Render.',
    ],
    platforms: ['Web', 'PWA (iOS & Android)', 'Mobile Browser'],
  },
  {
    id: 'yam-tv',
    title: 'YAM TV',
    subtitle: 'Bilingual Digital News & Media Publishing Portal',
    category: 'client',
    status: 'Client Project',
    featured: true,
    year: '2023–2024',
    link: 'https://yamtv-render.onrender.com',
    image: yamTvPreview,
    overview:
      'YAM TV (YAMtv) is an independent bilingual (French & English) online news and media publishing platform based in Ouagadougou, Burkina Faso, delivering national and international journalism across politics, economy, and society.',
    problem:
      'Independent digital newsrooms need a distraction-free editorial reading experience paired with a secure admin publishing area to manage bilingual articles, categories, and advertising placements.',
    solution:
      'Built a clean, fast-loading editorial journalism platform with full FR/EN article localization, categorized news feeds, a dedicated Admin Area (Espace Admin) for editors, and structured advertising & contact channels.',
    features: [
      'Bilingual French & English (FR/EN) newsroom interface and localized article publishing',
      'Structured editorial categories covering national politics, economy, and global news',
      'Dedicated Admin Area (Espace Admin) for article authoring, excerpts, and media management',
      'Clean typography and high-contrast editorial grid optimized for rapid reading',
      'Integrated Advertising (Publicité), About, and Contact sections',
    ],
    techStack: ['React', 'TypeScript', 'React Router', 'Firebase / Firestore', 'Tailwind CSS', 'Bilingual CMS (FR/EN)', 'Admin Portal', 'SEO & Open Graph'],
    contributions: [
      'Designed and built the responsive bilingual editorial news portal and reader experience.',
      'Implemented the Espace Admin content management workflow with FR/EN article support.',
      'Structured advertising, editorial attribution, and category navigation across devices.',
      'Deployed and optimized the production media platform on Render.',
    ],
    platforms: ['Web', 'Tablet', 'Mobile'],
  },
  {
    id: '2i-service',
    title: '2I SERVICE',
    subtitle: 'IT Hardware Store, Repair & Network Solutions PWA',
    category: 'web',
    status: 'Live',
    featured: true,
    year: '2024–2025',
    link: 'https://twoiservice.onrender.com',
    image: twoiServicePreview,
    overview:
      '2I SERVICE ("Matériel Informatique à Ouagadougou") is a bilingual FR/EN Progressive Web App combining an IT hardware retail storefront (PCs, smartphones, routers, accessories in FCFA) with computer repair, network installation, and breakdown reporting services.',
    problem:
      'Businesses and individual customers in Ouagadougou needed a unified platform to purchase verified IT hardware, book PC repairs or enterprise network cabling, and report technical breakdowns seamlessly.',
    solution:
      'Developed an installable PWA powered by Firebase Auth & Firestore featuring a searchable hardware shop, Google sign-in wishlist & order history, IT service booking, a Breakdown Report form (Signaler une panne), and instant WhatsApp ordering.',
    features: [
      'Installable PWA with native iOS & Android "Add to Home Screen" guidance and dark/light modes',
      'Boutique & Matériel catalog for laptops, smartphones, and networking hardware in FCFA',
      'Dedicated IT Services & Breakdown Reporting ("Signaler une panne / Rapport") workflows',
      'Google Sign-In authentication, personal Wishlist, Order History, and Advertising Partner space',
      'Bilingual FR/EN interface with 1-click WhatsApp product inquiries and tech support',
    ],
    techStack: ['React', 'TypeScript', 'React Router', 'Firebase Auth & Firestore', 'Google OAuth', 'Vite PWA & Service Workers', 'IndexedDB', 'Tailwind CSS'],
    contributions: [
      'Engineered the bilingual hardware e-commerce and IT repair services PWA.',
      'Integrated Firebase Authentication (Google Sign-In), Firestore wishlists, and order tracking.',
      'Built the customer breakdown reporting form, partner ad space, and network services showcase.',
      'Deployed and configured PWA caching and production hosting on Render.',
    ],
    platforms: ['Web', 'PWA (iOS & Android)', 'Mobile Browser'],
  },
  {
    id: 'aisca-burkina',
    title: 'AISCA BURKINA SARL',
    subtitle: 'Bilingual Real Estate & Property Services',
    category: 'client',
    status: 'Client Project',
    featured: true,
    year: '2025',
    link: 'https://aisca-burkina.onrender.com',
    image: aiscaPreview,
    overview:
      'AISCA BURKINA SARL is a bilingual (French & English) real estate and property management web platform built for a prestige Burkinabè real estate firm serving buyers, investors, and landlords in Ouagadougou and Bobo-Dioulasso.',
    problem:
      'Property buyers, diaspora investors, and landlords in Burkina Faso lacked a centralized, transparent digital portal to explore verified land titles, real estate advisory, and rental management mandates.',
    solution:
      'Engineered a clean, responsive FR/EN bilingual platform featuring 6 detailed real estate service portals, a dedicated Property Owners & Landlords management section, interactive inquiry forms, and instant WhatsApp advisor access.',
    features: [
      'Full French & English (FR/EN) real-time bilingual interface switching',
      'Six core real estate service workflows (Purchasing, Sales, Rental, Land Sourcing, Advisory, Property Management)',
      'Dedicated Landlords & Property Owners management mandate portal',
      'Direct WhatsApp advisor integration and structured contact inquiry form',
      'Responsive editorial layout with crimson brand accents and high readability',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Bilingual i18n (FR/EN)', 'SEO & Open Graph', 'WhatsApp Integration'],
    contributions: [
      'Architected and developed the full bilingual corporate real estate platform.',
      'Structured detailed service deliverables, benefits, and landlord onboarding flows.',
      'Integrated 7/7 direct WhatsApp concierge channels and interactive inquiry submission.',
      'Optimized responsiveness and deployed the production web application on Render.',
    ],
    platforms: ['Web', 'Tablet', 'Mobile'],
  },
  {
    id: 'chytess-collection',
    title: 'CHYTESS COLLECTION',
    subtitle: '3D Luxury Fashion & Editorial Storefront',
    category: 'web',
    status: 'Client Project',
    featured: true,
    year: '2026',
    link: 'https://chytess.onrender.com',
    image: chytessPreview,
    overview:
      'CHYTESS COLLECTION is a contemporary luxury fashion house and editorial e-commerce storefront featuring 3D WebGL campaign visuals, a scroll-controlled Digital Lookbook Theatre, and curated outerwear, suiting, footwear, and leather goods.',
    problem:
      'Contemporary luxury fashion labels need an immersive digital flagship that pairs high-fashion 3D editorial storytelling with effortless catalog discovery and direct boutique ordering.',
    solution:
      'Built an editorial luxury storefront in deep burgundy, champagne, and brushed gold combining Three.js 3D campaign scenes, a scroll-reactive Digital Lookbook Theatre, interactive search and bag management, and WhatsApp Boutique Concierge inquiries.',
    features: [
      'Interactive 3D WebGL hero campaign and scroll-controlled Digital Lookbook Theatre',
      'Curated luxury catalog across Outerwear, Suiting, Leather Goods, Footwear, and Accessories',
      'Multilingual storefront navigation with instant collection search and category filters',
      'Detailed product views with size/color selection and interactive shopping bag drawer',
      'Direct WhatsApp Boutique Concierge integration for Ouagadougou showroom inquiries',
    ],
    techStack: ['React', 'TypeScript', 'Three.js / WebGL', 'Framer Motion', 'Express.js', 'Tailwind CSS', 'LocalStorage', 'WhatsApp Concierge'],
    contributions: [
      'Designed and built the luxury editorial e-commerce storefront and catalog architecture.',
      'Integrated 3D WebGL campaign scenes and scroll-driven Digital Lookbook Theatre animations.',
      'Implemented product variant selection, search, shopping bag drawer, and multilingual support.',
      'Connected one-click WhatsApp Boutique Concierge ordering and deployed to Render.',
    ],
    platforms: ['Web', 'Tablet', 'Mobile'],
  },
  {
    id: 'dims-gadgets',
    title: 'DIMS GADGETS',
    subtitle: 'Electronics & Smart Tech Storefront',
    category: 'client',
    status: 'Client Project',
    featured: true,
    year: '2025–2026',
    link: 'https://dimsgadget.onrender.com',
    image: dimsPreview,
    overview:
      'DIMS GADGETS ("Better Gadgets, Better Life") is a modern Nigerian consumer electronics e-commerce storefront built for a Computer Village, Lagos gadget retailer—featuring Naira (₦) pricing, category filtering, shopping cart checkout, and one-click WhatsApp ordering.',
    problem:
      'Electronics buyers in Nigeria needed a fast, trustworthy online catalog to browse verified smartphones, laptops, smart watches, and accessories with transparent Naira pricing and instant local order confirmation.',
    solution:
      'Engineered a high-contrast white, obsidian, and vibrant orange storefront with instant product search, color variant selection, a dynamic Naira shopping cart, and automated WhatsApp order formatting for same-day Lagos dispatch and nationwide delivery.',
    features: [
      'Full product catalog across Smartphones, Laptops, Smart Watches, Speakers, and Chargers',
      'Live Nigerian Naira (₦ / NGN) pricing with category filtering and instant search',
      'Interactive shopping cart drawer with quantity, color variant, and live total calculation',
      'Automated WhatsApp order message generator for instant checkout and dispatch',
      'Responsive mobile-first retail storefront tailored for Nigerian shoppers',
    ],
    techStack: ['React', 'TypeScript', 'Framer Motion', 'Express.js', 'Tailwind CSS', 'LocalStorage Cart', 'Admin Portal', 'WhatsApp Checkout'],
    contributions: [
      'Designed and built the complete electronics retail storefront and brand UI system.',
      'Implemented product catalog filtering, search, color selection, and Naira cart totals.',
      'Built automated WhatsApp order formatting for seamless customer checkout.',
      'Deployed and optimized the production web application on Render.',
    ],
    platforms: ['Web', 'Tablet', 'Mobile'],
  },
  {
    id: 'vinneem',
    title: 'VINNEEM',
    subtitle: 'Hierarchical Property Management & Commerce SaaS',
    category: 'saas',
    status: 'Live',
    featured: true,
    year: '2026',
    link: 'https://vinneem.onrender.com',
    image: vinneemPreview,
    overview:
      'VINNEEM (Systèmes VinNeem Immobiliers S.A.) is a full-stack hierarchical property management and commerce SaaS platform featuring Super Admin listing caps, Sub-Admin & Agent tenant provisioning, real-time FCFA rent & ONEA caution ledgers, and an integrated property & video marketplace.',
    problem:
      'Real estate agencies, landlords (bailleurs), and property managers in Burkina Faso struggled with fragmented rent tracking, opaque utility cautions (ONEA), unverified agent listings, and disconnected maintenance requests.',
    solution:
      'Architected a multi-role FR/EN SaaS platform backed by Firebase Auth, Cloud Firestore with offline localCache fallback, SubtleCrypto SHA-256 salted security, jsPDF ledger reporting (RPC Général & par Propriétaire), and Orange Money / WhatsApp workflows.',
    features: [
      'Hierarchical RBAC across Super Admin, Sub-Admin, Landlord (Bailleur), Agent, and Tenant (Locataire) portals',
      'Admin listing caps, agent tenant provisioning, and escrow/séquestre-inspired audit trail logging',
      'Real-time FCFA rent & ONEA caution ledgers with instant jsPDF financial reports (RPC Général & par Propriétaire)',
      'Property & 10-second video promo marketplace backed by IndexedDB chunked video caching and Cloudinary/media uploads',
      'Maintenance ticketing workflow (Plumbing, Electrical, HVAC Climate, Smart Security) with Orange Money & WhatsApp support',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Firebase Auth & Firestore',
      'jsPDF Ledger Reports',
      'IndexedDB & LocalCache',
      'SubtleCrypto SHA-256 & RBAC',
      'Tailwind CSS',
      'Orange Money & WhatsApp',
    ],
    contributions: [
      'Architected the end-to-end hierarchical multi-role property management SaaS and commerce marketplace.',
      'Implemented real-time FCFA rent & ONEA caution ledgers with automated jsPDF RPC reporting.',
      'Built SubtleCrypto SHA-256 salted credential hashing, audit logs, and resilient Firestore offline caching.',
      'Engineered IndexedDB chunked video promo storage, maintenance ticketing, and bilingual FR/EN UX deployed on Render.',
    ],
    platforms: ['Web', 'SaaS Portal', 'Mobile Browser'],
  },
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend, 3D & Web Engineering',
    skills: [
      { name: 'React & TypeScript', level: 'Advanced' },
      { name: 'JavaScript (ES6+) & Vite', level: 'Advanced' },
      { name: 'Tailwind CSS & Dark/Light Theming', level: 'Advanced' },
      { name: 'Framer Motion & UI Animations', level: 'Advanced' },
      { name: 'React Router & SPA Navigation', level: 'Advanced' },
      { name: 'Three.js / WebGL & 3D Graphics', level: 'Intermediate / Advanced' },
      { name: 'Progressive Web Apps & Service Workers', level: 'Advanced' },
      { name: 'Bilingual i18n Localization (FR/EN)', level: 'Advanced' },
      { name: 'HTML5, CSS3 & Lucide Design Systems', level: 'Advanced' },
    ],
  },
  {
    title: 'Backend, Cloud & Integrations',
    skills: [
      { name: 'Node.js & Express.js', level: 'Intermediate / Advanced' },
      { name: 'Firebase Auth, Google OAuth & Firestore', level: 'Advanced' },
      { name: 'IndexedDB, LocalCache & LocalStorage', level: 'Advanced' },
      { name: 'RBAC, JWT & SubtleCrypto SHA-256 Security', level: 'Intermediate / Advanced' },
      { name: 'REST API & Audit Log Architectures', level: 'Advanced' },
      { name: 'WhatsApp & Orange Money Workflows', level: 'Advanced' },
      { name: 'Media Upload & Video Chunk Pipelines', level: 'Advanced' },
      { name: 'Cloud Deployment (Render & CI/CD)', level: 'Advanced' },
      { name: 'Git & GitHub Version Control', level: 'Advanced' },
    ],
  },
  {
    title: 'AI, Commerce, SEO & IT Solutions',
    skills: [
      { name: 'Gemini AI SDK & Prompt Engineering', level: 'Intermediate / Advanced' },
      { name: 'E-Commerce Carts & Multi-Currency (FCFA / ₦)', level: 'Advanced' },
      { name: 'Real Estate SaaS, CMS & Rent Ledgers', level: 'Advanced' },
      { name: 'SEO, Open Graph & Social Meta Cards', level: 'Advanced' },
      { name: 'PDF Reports (jsPDF) & Canvas Compression', level: 'Advanced' },
      { name: 'SaaS Application Development', level: 'Professional Focus' },
      { name: 'Android & Mobile-First Web Engineering', level: 'Professional Focus' },
      { name: 'IT Hardware, Networks & Fault Diagnostics', level: 'Advanced' },
      { name: 'Performance Audits, Testing & Maintenance', level: 'Advanced' },
    ],
  },
];

export const ACHIEVEMENTS_DATA: string[] = [
  'Founded D.VORTEXX and architected a flagship 3D interactive portfolio powered by React, TypeScript, Three.js, Framer Motion, Express.js, jsPDF compression, and Gemini AI.',
  'Shipped 7+ live production web & SaaS platforms across Burkina Faso and Nigeria—serving hierarchical real estate & rent ledgers (VinNeem), commerce, news media, fashion, and IT services.',
  'Engineered VinNeem—a hierarchical multi-role property management & commerce SaaS featuring Super Admin listing caps, agent tenant provisioning, FCFA/ONEA rent ledgers, jsPDF RPC reports, and SubtleCrypto SHA-256 security.',
  'Built WAGA SHOP and 2I SERVICE as installable Progressive Web Apps (PWAs) using Service Workers, Vite PWA, IndexedDB/LocalStorage caching, Firebase/Firestore, and Google OAuth.',
  'Pioneered frictionless multi-currency (FCFA & ₦) shopping carts, Orange Money flows, and automated WhatsApp checkouts across VinNeem, WAGA SHOP, 2I SERVICE, AISCA BURKINA SARL, CHYTESS, and DIMS GADGETS.',
  'Engineered bilingual French & English (FR/EN) interfaces, Dark/Light theming systems, SEO/Open Graph metadata, Admin CMS portals, and interactive 3D WebGL experiences.',
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    role: 'Founder & Full-Stack Software Engineer',
    company: 'D.VORTEXX',
    period: '2022–Present',
    tag: 'Founder-Led Tech Studio · Full-Stack Web, SaaS & 3D',
    responsibilities: [
      'Began software engineering in 2022 and established D.VORTEXX, delivering 7+ live production web & SaaS platforms across property management, e-commerce, media, real estate, luxury fashion, and IT.',
      'Architected full-stack React, TypeScript, Node.js, and Firebase/Firestore applications with responsive Tailwind CSS interfaces.',
      'Built custom 3D WebGL experiences with Three.js and integrated Gemini AI capabilities for interactive web tools.',
      'Managed end-to-end cloud deployments on Render, performance tuning, technical support, and client onboarding.',
    ],
  },
  {
    role: 'Lead Full-Stack SaaS Engineer',
    company: 'VINNEEM',
    period: '2026',
    tag: 'Specialization: Multi-Role Real Estate SaaS & Rent Ledgers',
    projectLink: 'https://vinneem.onrender.com',
    responsibilities: [
      'Architected a hierarchical multi-role property management SaaS serving Super Admins, Sub-Admins, Landlords, Agents, and Tenants in Burkina Faso.',
      'Engineered real-time FCFA rent & ONEA caution ledgers, jsPDF RPC financial reports, maintenance ticketing, and a video promo marketplace.',
      'Implemented Firebase Auth/Firestore with resilient localCache fallback, IndexedDB video chunking, and SubtleCrypto SHA-256 security audit logging.',
    ],
  },
  {
    role: 'Full-Stack & 3D Web Developer',
    company: 'CHYTESS COLLECTION',
    period: '2026',
    tag: 'Specialization: 3D WebGL Luxury Fashion E-Commerce',
    projectLink: 'https://chytess.onrender.com',
    responsibilities: [
      'Engineered an editorial luxury fashion storefront with Three.js 3D WebGL hero visuals and scroll-controlled lookbook theatre.',
      'Built curated product catalog filtering, variant selection, shopping bag drawer, and WhatsApp Boutique Concierge integration.',
    ],
  },
  {
    role: 'Lead Frontend & E-Commerce Developer',
    company: 'DIMS GADGETS',
    period: '2025–2026',
    tag: 'Specialization: Consumer Electronics Retail Storefront',
    projectLink: 'https://dimsgadget.onrender.com',
    responsibilities: [
      'Built an electronics retail storefront in Naira (₦) for smartphones, laptops, smartwatches, speakers, and accessories.',
      'Implemented interactive shopping cart, variant selection, search, and automated WhatsApp order checkout.',
    ],
  },
  {
    role: 'Full-Stack Web Developer',
    company: 'AISCA BURKINA SARL',
    period: '2025',
    tag: 'Specialization: Bilingual FR/EN Real Estate Portal',
    projectLink: 'https://aisca-burkina.onrender.com',
    responsibilities: [
      'Built a bilingual (FR/EN) real estate and property management web platform for Burkina Faso.',
      'Implemented six detailed property service portals, a landlords mandate section, and direct WhatsApp advisor flows.',
    ],
  },
  {
    role: 'Full-Stack PWA & IT Solutions Developer',
    company: '2I SERVICE',
    period: '2024–2025',
    tag: 'Specialization: IT Hardware Commerce & Diagnostics PWA',
    projectLink: 'https://twoiservice.onrender.com',
    responsibilities: [
      'Built a bilingual (FR/EN) PWA for IT hardware sales (PCs, smartphones, networking) in FCFA alongside repair & network installation services.',
      'Integrated Firebase Auth (Google Sign-In), wishlists, breakdown reporting ("Signaler une panne"), and WhatsApp ordering.',
    ],
  },
  {
    role: 'Lead Full-Stack PWA Architect',
    company: 'WAGA SHOP',
    period: '2024–Present',
    tag: 'Specialization: Multi-City WhatsApp Marketplace PWA',
    projectLink: 'https://wagashop.onrender.com',
    responsibilities: [
      'Architected a bilingual (FR/EN) PWA marketplace connecting buyers and sellers across 15 Burkinabè cities via 1-click WhatsApp commerce.',
      'Implemented Firebase/Firestore product catalogs, 24h WAGA Stories, seller shop sharing, and dark/light modes.',
      'Built mobile-first responsive storefront layouts with zero-commission FCFA ordering.',
    ],
  },
  {
    role: 'Web & Editorial CMS Developer',
    company: 'YAM TV',
    period: '2023–2024',
    tag: 'Specialization: Bilingual FR/EN Digital News Portal',
    projectLink: 'https://yamtv-render.onrender.com',
    responsibilities: [
      'Developed an independent bilingual (FR/EN) digital news and media publishing portal for Ouagadougou.',
      'Implemented an Admin Area (Espace Admin) for article publishing, categories, and advertising management.',
      'Optimized editorial typography, usability, and cross-device reading performance.',
    ],
  },
  {
    role: 'Junior Web Developer & IT Support Specialist',
    company: 'Freelance & Early Engineering',
    period: '2022–2023',
    tag: 'Specialization: Core Web Foundations & IT Diagnostics',
    responsibilities: [
      'Started software development in 2022, mastering HTML5, CSS3, JavaScript (ES6+), Git, and responsive UI engineering through hands-on builds.',
      'Provided IT hardware diagnostics, OS/network troubleshooting, and foundational web maintenance for local clients in Ouagadougou.',
    ],
  },
];

export const EDUCATION_DATA = {
  title: 'Self-Taught Full-Stack Software Engineer',
  period: '2022–Present',
  approach:
    'Intensive project-based software engineering education focused on official documentation, full-stack architecture, cloud deployments, PWAs, 3D WebGL, and real-world client product delivery.',
  studyTopics: [
    'React, TypeScript & React Router',
    'Framer Motion & Three.js WebGL',
    'Node.js, Express.js & REST APIs',
    'Firebase Auth, Google OAuth & Firestore',
    'PWA, Service Workers & IndexedDB',
    'Tailwind CSS & Dark/Light Theming',
    'Bilingual i18n Systems (FR/EN)',
    'Multi-Currency Carts & WhatsApp Checkout',
    'JWT Security, Admin CMS & Media Uploads',
    'SEO, Open Graph & jsPDF Compression',
    'Gemini AI SDK Integration',
    'Git, GitHub, Render & IT Infrastructure',
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Development',
    description:
      'Engineering fast, scalable, and responsive web applications with modern frontend interfaces and robust backend architectures.',
    deliverables: ['Custom Web Applications', 'Responsive Frontend UI', 'Node.js/Express Backend', 'Database Integration'],
    icon: 'code',
  },
  {
    id: 'saas',
    title: 'SaaS Application Development',
    description:
      'Designing and developing subscription-ready digital products with user management, dashboards, and automated workflows.',
    deliverables: ['Custom SaaS Dashboards', 'Role-Based Access Control', 'User Management', 'API Integrations'],
    icon: 'layers',
  },
  {
    id: 'android',
    title: 'Android Application Development',
    description:
      'Building performant, accessible mobile applications tailored for Android platforms and cross-device environments.',
    deliverables: ['Mobile App Interfaces', 'API Data Syncing', 'Offline Workflows', 'Performance Optimization'],
    icon: 'smartphone',
  },
  {
    id: 'api',
    title: 'Backend & REST API Development',
    description:
      'Creating secure, well-documented RESTful APIs that connect client interfaces to database engines and external services.',
    deliverables: ['RESTful API Endpoints', 'Authentication Middleware', 'Data Validation', 'Technical Documentation'],
    icon: 'server',
  },
  {
    id: 'ai',
    title: 'AI-Powered Digital Solutions',
    description:
      'Integrating advanced AI capabilities including text synthesis, smart search, and generative automation into web apps.',
    deliverables: ['Gemini AI Integration', 'Smart Content Generation', 'Custom Prompt Engines', 'API Proxies'],
    icon: 'cpu',
  },
  {
    id: 'it-support',
    title: 'IT Troubleshooting & Technical Support',
    description:
      'Providing reliable IT technical support, infrastructure troubleshooting, system maintenance, and performance audits.',
    deliverables: ['Technical Diagnostic Audits', 'System Maintenance', 'Software Deployment', 'Troubleshooting'],
    icon: 'wrench',
  },
];

export const PROFESSIONAL_STRENGTHS = [
  'Excellent problem-solving and analytical skills',
  'Strong IT troubleshooting ability',
  'Fast learner with high adaptability to new tech',
  'Effective communication and teamwork',
  'Strong organizational and time-management skills',
  'High level of professionalism and integrity',
  'Ability to work under pressure and meet strict deadlines',
  'Passion for innovation and continuous learning',
];

export const LANGUAGES = [
  { name: 'English', proficiency: 'Fluent' },
  { name: 'French', proficiency: 'Professional Working Proficiency' },
];
