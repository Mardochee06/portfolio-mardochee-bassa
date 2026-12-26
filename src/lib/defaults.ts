import type {
  SiteProfile,
  Project,
  Skill,
  Experience,
  EducationCertification,
} from "@/db/schema";

export const DEFAULT_PROFILE: Omit<SiteProfile, "id" | "updatedAt"> = {
  fullName: "Mardochée Christogone BASSA",
  displayName: "Mardochée BASSA",
  roleTitle: "Développeur Full Stack & Digitalisation",
  tagline: "Concevoir des produits web et mobiles fiables, de l'idée à la production.",
  shortBio:
    "Informaticien polyvalent avec une expérience en développement Full Stack chez Melesisoft. Je conçois, développe et maintiens des applications web et mobiles sur mesure pour accompagner la digitalisation des organisations et entreprises.",
  longBio:
    "Formé en Génie Logiciel au CFI-CIRAS et riche d'une expérience de développeur Full Stack chez Melesisoft, j'interviens sur l'ensemble du cycle de vie d'un produit numérique : analyse des besoins métier, modélisation de bases de données, développement web et mobile, déploiement cloud et maintenance évolutive.\n\nMon objectif est simple : transformer des processus manuels ou complexes en outils numériques clairs, rapides et durables — aussi bien pour des PME et entrepreneurs qui lancent leur activité digitale que pour des équipes techniques exigeantes.",
  vision:
    "Un bon logiciel ne se mesure pas à la complexité de son code, mais à sa clarté pour l'utilisateur final, sa fiabilité au quotidien et sa capacité à évoluer proprement avec le métier.",
  location: "Brazzaville, Congo",
  availabilityText: "Disponible pour missions freelance & projets",
  availableForWork: true,
  avatarUrl: "/images/mardochee-detoure.png",
  cvUrl: "/cv/CV-Mardochee-BASSA.pdf",
  email: "bassamardoche@gmail.com",
  phone: "+242 05 396 83 89",
  whatsappNumber: "242053968389",
  githubUrl: "https://github.com/Mardochee06",
  linkedinUrl: "https://www.linkedin.com/in/mardochee-bassa-62b19b424",
  externalLinks: [],
};

export const DEFAULT_PROJECTS: Array<
  Omit<Project, "id" | "createdAt" | "updatedAt">
> = [
  {
    slug: "styfer-groupe",
    title: "Styfer Groupe",
    subtitle: "Présence digitale professionnelle et vitrine métier en production",
    category: "Web",
    accentColor: "#0D6E5C",
    problem:
      "Disposer d'une plateforme web moderne, rapide et crédible pour présenter les activités de Styfer Groupe et faciliter la prise de contact avec les clients et partenaires.",
    objectives:
      "Offrir une vitrine claire, responsive sur mobile et optimisée pour le référencement naturel, avec une administration simple du contenu.",
    features: [
      "Interface client React + Vite + TypeScript avec mode clair et mode sombre",
      "Tableaux de bord et visualisations de données (Recharts)",
      "Génération et export de documents Word (docx)",
      "API sécurisée Node.js / Express + TypeScript (JWT, Zod) sur Render & PostgreSQL Neon",
    ],
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Vercel",
      "Render",
      "Neon",
    ],
    status: "en_production",
    featured: true,
    published: true,
    demoUrl: "",
    githubUrl: "",
    coverImageUrl: "/projects/styfer-groupe/01-accueil.webp",
    screenshots: [
      { url: "/projects/styfer-groupe/01-accueil.webp", caption: "Page d'accueil et mise en avant des activités" },
      { url: "/projects/styfer-groupe/02-services.webp", caption: "Présentation des services du groupe" },
      { url: "/projects/styfer-groupe/03-immobilier.webp", caption: "Module Immobilier" },
      { url: "/projects/styfer-groupe/04-auto.webp", caption: "Module Automobile" },
      { url: "/projects/styfer-groupe/05-energie.webp", caption: "Module Énergie" },
      { url: "/projects/styfer-groupe/06-finance.webp", caption: "Module Finance" },
      { url: "/projects/styfer-groupe/07-mon-espace.webp", caption: "Espace client sécurisé" },
      { url: "/projects/styfer-groupe/08-mobile.webp", caption: "Version mobile responsive" },
    ],
    year: "2026",
    clientOrContext: "Client entreprise",
    sortOrder: 1,
  },
  {
    slug: "plateforme-parapharmacie",
    title: "Plateforme de Parapharmacie",
    subtitle: "Catalogue produits, commandes en ligne et espace d'administration",
    category: "Web",
    accentColor: "#15803D",
    problem:
      "Permettre à une parapharmacie de présenter son catalogue produits en ligne, de recevoir des commandes structurées et de gérer ses articles sans intervention technique.",
    objectives:
      "Digitaliser le catalogue et la prise de commande avec un back-office autonome, rapide à prendre en main au quotidien.",
    features: [
      "Catalogue produits organisé par catégories avec fiches détaillées",
      "Parcours de commande fluide adapté aux clients sur smartphone",
      "Espace d'administration complet (produits, stocks, commandes)",
      "Mise en production active",
    ],
    technologies: ["TypeScript", "CSS", "JavaScript"],
    status: "en_production",
    featured: true,
    published: true,
    demoUrl: "",
    githubUrl: "",
    coverImageUrl: "/projects/parapharmacie/01-accueil.webp",
    screenshots: [
      { url: "/projects/parapharmacie/01-accueil.webp", caption: "Accueil Ket Parapharmacie Care (Desktop)" },
      { url: "/projects/parapharmacie/02-catalogue.webp", caption: "Catalogue produits et filtres" },
      { url: "/projects/parapharmacie/03-produit.webp", caption: "Fiche produit détaillée" },
      { url: "/projects/parapharmacie/04-mobile-accueil.webp", caption: "Accueil sur smartphone" },
      { url: "/projects/parapharmacie/05-mobile-catalogue.webp", caption: "Catalogue sur smartphone" },
      { url: "/projects/parapharmacie/06-mobile-panier.webp", caption: "Panier et commande rapide sur mobile" },
    ],
    year: "2026",
    clientOrContext: "Projet client",
    sortOrder: 2,
  },
  {
    slug: "kotanga-school",
    title: "KoTanga School",
    subtitle: "Plateforme complète de gestion d'établissement scolaire",
    category: "Web",
    accentColor: "#0F766E",
    problem:
      "La gestion manuelle des inscriptions, des classes, des notes, des présences et des frais de scolarité génère des erreurs, des retards et une perte de visibilité pour l'administration scolaire.",
    objectives:
      "Centraliser toute l'administration scolaire dans une interface fiable et structurée, accessible aux équipes administratives et pédagogiques.",
    features: [
      "Gestion des élèves, inscriptions, classes et affectations",
      "Suivi des notes, bulletins et parcours académique",
      "Gestion des frais de scolarité et paiements",
      "Tableaux de bord et rôles utilisateurs dédiés",
    ],
    technologies: ["PHP", "Laravel", "Blade", "CSS", "JavaScript"],
    status: "termine",
    featured: true,
    published: true,
    demoUrl: "",
    githubUrl: "",
    coverImageUrl: "/projects/kotanga-school/01-dashboard-sombre.webp",
    screenshots: [
      { url: "/projects/kotanga-school/01-dashboard-sombre.webp", caption: "Tableau de bord direction (mode sombre)" },
      { url: "/projects/kotanga-school/02-dashboard-clair.webp", caption: "Tableau de bord direction (mode clair)" },
      { url: "/projects/kotanga-school/03-eleves.webp", caption: "Gestion des élèves et inscriptions" },
      { url: "/projects/kotanga-school/04-finances-caisse.webp", caption: "Suivi des finances et de la caisse" },
      { url: "/projects/kotanga-school/05-statistiques.webp", caption: "Statistiques et pilotage" },
      { url: "/projects/kotanga-school/06-mobile.webp", caption: "Interface mobile responsive" },
      { url: "/projects/kotanga-school/07-connexion.webp", caption: "Écran de connexion sécurisé" },
    ],
    year: "2025",
    clientOrContext: "Produit métier · Éducation",
    sortOrder: 3,
  },
  {
    slug: "pesamenga",
    title: "PesaMenga",
    subtitle: "Plateforme de gestion des urgences sanguines et mise en relation donneurs",
    category: "Web & Mobile",
    accentColor: "#B91C1C",
    problem:
      "En situation d'urgence médicale, trouver rapidement un donneur compatible par groupe sanguin reste critique et repose souvent sur des relais informels lents.",
    objectives:
      "Accélérer la mise en relation entre les besoins urgents en sang et les donneurs volontaires disponibles selon le groupe sanguin et la proximité.",
    features: [
      "Publication et suivi d'alertes de besoins urgents par groupe sanguin",
      "Répertoire et profil des donneurs volontaires",
      "Filtrage rapide par compatibilité sanguine et localisation",
      "Interface pensée pour une consultation rapide sur mobile",
    ],
    technologies: ["Python", "JavaScript"],
    status: "termine",
    featured: true,
    published: true,
    demoUrl: "",
    githubUrl: "",
    coverImageUrl: "/projects/pesamenga/01-accueil.webp",
    screenshots: [
      { url: "/projects/pesamenga/01-accueil.webp", caption: "Page d'accueil PesaMenga" },
      { url: "/projects/pesamenga/02-vue-1.webp", caption: "Interface de la plateforme (vue 1)" },
      { url: "/projects/pesamenga/03-vue-2.webp", caption: "Interface de la plateforme (vue 2)" },
      { url: "/projects/pesamenga/04-vue-3.webp", caption: "Interface de la plateforme (vue 3)" },
      { url: "/projects/pesamenga/05-vue-4.webp", caption: "Interface de la plateforme (vue 4)" },
      { url: "/projects/pesamenga/06-vue-5.webp", caption: "Interface de la plateforme (vue 5)" },
    ],
    year: "2025",
    clientOrContext: "Impact social · Santé",
    sortOrder: 4,
  },
  {
    slug: "heureuseshop",
    title: "HeureuseShop",
    subtitle: "Application de gestion de stock et des ventes de boutique",
    category: "Web & Mobile",
    accentColor: "#B45309",
    problem:
      "Les commerçants peinent à suivre avec précision les entrées/sorties de stock, les marges journalières et l'historique des ventes sans outil adapté à leur rythme terrain.",
    objectives:
      "Proposer une application mobile et web simple pour enregistrer chaque vente en quelques secondes et suivre l'état du stock en temps réel.",
    features: [
      "Catalogue articles avec suivi automatique des quantités en stock",
      "Enregistrement rapide des ventes et calcul des recettes",
      "Alertes de seuil de stock bas",
      "Synthèse journalière et historique des mouvements",
    ],
    technologies: ["React", "SQLite"],
    status: "en_developpement",
    featured: false,
    published: true,
    demoUrl: "",
    githubUrl: "",
    coverImageUrl: "",
    screenshots: [],
    year: "2026",
    clientOrContext: "Commerce · Retail",
    sortOrder: 5,
  },
  {
    slug: "eadcapp",
    title: "EadcApp",
    subtitle: "Application de gestion complète d'une église",
    category: "Web & Mobile",
    accentColor: "#334155",
    problem:
      "Coordonner les membres, les départements, les activités et la trésorerie d'une église sur des registres dispersés complique le suivi administratif et financier.",
    objectives:
      "Unifier la gestion administrative, communautaire et financière de l'église au sein d'une application claire et sécurisée.",
    features: [
      "Gestion des membres, départements et responsabilités",
      "Suivi transparent de la trésorerie et des contributions",
      "Planification des programmes et événements",
      "Accès multi-rôles sécurisé pour l'équipe dirigeante",
    ],
    technologies: ["TypeScript"],
    status: "en_developpement",
    featured: false,
    published: true,
    demoUrl: "",
    githubUrl: "",
    coverImageUrl: "/projects/eadcapp/01-portail-public.webp",
    screenshots: [
      { url: "/projects/eadcapp/01-portail-public.webp", caption: "Portail public d'une assemblée" },
      { url: "/projects/eadcapp/02-tableau-de-bord.webp", caption: "Tableau de bord administratif et trésorerie" },
      { url: "/projects/eadcapp/03-finances-depenses.webp", caption: "Gestion des finances et dépenses" },
      { url: "/projects/eadcapp/04-rapport-modele-papier.webp", caption: "Rapport financier prêt à l'impression" },
      { url: "/projects/eadcapp/05-reseau-multi-eglises.webp", caption: "Vue réseau multi-églises" },
      { url: "/projects/eadcapp/06-galerie-projets.webp", caption: "Galerie et suivi des projets de l'assemblée" },
      { url: "/projects/eadcapp/07-connexion.webp", caption: "Écran de connexion multi-rôles" },
    ],
    year: "2026",
    clientOrContext: "Gestion associative & communautaire",
    sortOrder: 6,
  },
];

export const DEFAULT_SKILLS: Array<Omit<Skill, "id">> = [
  // Backend
  { name: "PHP", category: "Backend", level: "maitrise", sortOrder: 1 },
  { name: "Laravel", category: "Backend", level: "maitrise", sortOrder: 2 },
  { name: "Node.js & Express", category: "Backend", level: "maitrise", sortOrder: 3 },
  { name: "Python", category: "Backend", level: "utilise", sortOrder: 4 },
  { name: "Drizzle ORM", category: "Backend", level: "utilise", sortOrder: 5 },

  // Frontend
  { name: "JavaScript", category: "Frontend", level: "maitrise", sortOrder: 5 },
  { name: "TypeScript", category: "Frontend", level: "maitrise", sortOrder: 6 },
  { name: "React", category: "Frontend", level: "maitrise", sortOrder: 7 },
  { name: "Next.js", category: "Frontend", level: "maitrise", sortOrder: 8 },
  { name: "HTML5 & CSS3", category: "Frontend", level: "maitrise", sortOrder: 9 },
  { name: "Tailwind CSS", category: "Frontend", level: "maitrise", sortOrder: 10 },
  { name: "WordPress", category: "Frontend", level: "maitrise", sortOrder: 11 },
  { name: "Vue.js", category: "Frontend", level: "utilise", sortOrder: 12 },

  // Mobile
  { name: "React Native", category: "Mobile", level: "maitrise", sortOrder: 13 },
  { name: "Expo", category: "Mobile", level: "maitrise", sortOrder: 14 },

  // Bases de données
  { name: "MySQL", category: "Bases de données", level: "maitrise", sortOrder: 15 },
  { name: "PostgreSQL", category: "Bases de données", level: "maitrise", sortOrder: 16 },
  { name: "SQLite", category: "Bases de données", level: "maitrise", sortOrder: 17 },
  { name: "Oracle", category: "Bases de données", level: "maitrise", sortOrder: 18 },

  // Déploiement & Cloud
  { name: "Vercel", category: "Déploiement & Cloud", level: "maitrise", sortOrder: 19 },
  { name: "Neon (PostgreSQL)", category: "Déploiement & Cloud", level: "maitrise", sortOrder: 20 },
  { name: "Render", category: "Déploiement & Cloud", level: "maitrise", sortOrder: 21 },

  // Outils & Support
  { name: "Git & GitHub", category: "Outils & Support", level: "maitrise", sortOrder: 22 },
  { name: "Vite", category: "Outils & Support", level: "maitrise", sortOrder: 23 },
  { name: "Maintenance & Administration web", category: "Outils & Support", level: "maitrise", sortOrder: 24 },
  { name: "Notions de sécurité", category: "Outils & Support", level: "utilise", sortOrder: 25 },
];

export const DEFAULT_EXPERIENCES: Array<Omit<Experience, "id">> = [
  {
    role: "Développeur Full Stack",
    company: "Melesisoft",
    period: "2025 – 2026",
    location: "Brazzaville, Congo",
    description:
      "Conception, développement et maintien d'applications web et mobiles, administration de bases de données et accompagnement technique des utilisateurs.",
    highlights: [
      "Conception et développement d'applications web et mobiles",
      "Maintenance corrective et évolutive des applications en production",
      "Administration de bases de données (Oracle, MySQL, SQLite)",
      "Support technique aux utilisateurs et résolution d'incidents",
      "Optimisation des performances et création de sites WordPress",
    ],
    technologies: ["PHP", "Laravel", "React", "React Native", "Oracle", "MySQL", "SQLite", "WordPress"],
    sortOrder: 1,
  },
  {
    role: "Développeur Indépendant (Web & Mobile)",
    company: "Projets clients & produits personnels",
    period: "2024 – 2026",
    location: "Brazzaville, Congo",
    description:
      "Analyse des besoins métier et réalisation de bout en bout de solutions de gestion et plateformes digitales pour entreprises, commerces et organisations.",
    highlights: [
      "Mise en production de sites et plateformes métier (Styfer Groupe, plateforme de parapharmacie)",
      "Développement de KoTanga School (gestion scolaire complète) et PesaMenga (urgences sanguines)",
      "Développement d'applications de gestion terrain : HeureuseShop, EadcApp, gestion de restaurant, parc automobile, cotisations d'association et trésorerie",
      "Déploiement cloud et hébergement (Vercel, Neon, Render)",
    ],
    technologies: ["Next.js", "TypeScript", "Laravel", "React Native", "Expo", "PostgreSQL", "Vercel", "Neon"],
    sortOrder: 2,
  },
];

export const DEFAULT_EDUCATION_CERTIFICATIONS: Array<
  Omit<EducationCertification, "id">
> = [
  {
    type: "formation",
    title: "Licence 3 — Génie Logiciel",
    organization: "CFI-CIRAS",
    dateLabel: "2025 – 2026",
    details: "Enseignements achevés, soutenance en attente.",
    credentialUrl: "",
    sortOrder: 1,
  },
  {
    type: "formation",
    title: "Baccalauréat série D",
    organization: "Lycée Fulbert Youlou",
    dateLabel: "2019 – 2022",
    details: "Série scientifique.",
    credentialUrl: "",
    sortOrder: 2,
  },
  {
    type: "certification",
    title: "Cisco CCNA 1 & CCNA 2",
    organization: "Cisco Networking Academy",
    dateLabel: "Certifié",
    details: "Réseaux informatiques, commutation, routage et fondamentaux d'infrastructure.",
    credentialUrl: "",
    sortOrder: 3,
  },
  {
    type: "certification",
    title: "Cisco IT Essentials",
    organization: "Cisco Networking Academy",
    dateLabel: "Certifié",
    details: "Architecture matérielle, systèmes d'exploitation, maintenance et support informatique.",
    credentialUrl: "",
    sortOrder: 4,
  },
  {
    type: "certification",
    title: "Cisco Cybersecurity Essentials",
    organization: "Cisco Networking Academy",
    dateLabel: "Certifié",
    details: "Fondamentaux de la cybersécurité, protection des systèmes et bonnes pratiques.",
    credentialUrl: "",
    sortOrder: 5,
  },
  {
    type: "certification",
    title: "Attestation Agile / Scrum",
    organization: "Formation Gestion de Projet Agile",
    dateLabel: "Attestation",
    details: "Méthodologies agiles, gestion itérative, découpage en sprints et livraison continue.",
    credentialUrl: "",
    sortOrder: 6,
  },
];
