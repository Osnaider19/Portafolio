export const studies = [
  {
    title: "Desarrollo Web y Programación",
    corporation: "Ironhack (Spain)",
    date: "10/2024 – 12/2024",
  },
  {
    title: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)",
    corporation: "Ilerna",
    date: "09/2023 – 06/2025",
  },
  {
    title: "Grado en Gestión de Recursos Humanos / Administración de Personal",
    corporation: "Universidad de Valencia",
    date: "09/2011 – 06/2015",
  },
  {
    title: "Grado Superior en Administración y Gestión de Empresas",
    corporation: "IES Serpis",
    date: "09/2009 – 06/2011",
  },
];

export const IconKeys = {
  html: "html",
  css: "css",
  javaScript: "javaScript",
  typeScript: "typeScript",
  python: "python",
  react: "react",
  express: "express",
  astro: "astro",
  nextjs: "nextjs",
  jest: "jest",
  git: "git",
  github: "github",
  php: "php",
  nodejs: "nodejs",
  mongodb: "mongodb",
  vite: "vite",
  jira: "jira",
  figma: "figma",
  miro: "miro",
  postman: "postman",
  bruno: "bruno",
  notion: "notion",
  trello: "trello",
  netlify: "netlify",
  markdown: "markdown"
};

export const skills = [
  { title: "HTML", icon: IconKeys.html },
  { title: "CSS", icon: IconKeys.css },
  { title: "JavaScript", icon: IconKeys.javaScript },
  { title: "TypeScript", icon: IconKeys.typeScript },
  { title: "React", icon: IconKeys.react },
  { title: "Next.js", icon: IconKeys.nextjs },
  { title: "Node.js", icon: IconKeys.nodejs },
  { title: "Express.js", icon: IconKeys.express },
  { title: "MongoDB", icon: IconKeys.mongodb },
  { title: "Astro", icon: IconKeys.astro },
  { title: "Python", icon: IconKeys.python },
  { title: "Jest", icon: IconKeys.jest },
  { title: "Git", icon: IconKeys.git },
  { title: "GitHub", icon: IconKeys.github },
  { title: "Vite", icon: IconKeys.vite },
  { title: "Jira", icon: IconKeys.jira },
  { title: "Trello", icon: IconKeys.trello },
  { title: "Figma", icon: IconKeys.figma },
  { title: "Miro", icon: IconKeys.miro },
  { title: "Postman", icon: IconKeys.postman },
  { title: "Bruno", icon: IconKeys.bruno },
  { title: "Notion", icon: IconKeys.notion },
  { title: "Netlify", icon: IconKeys.netlify },
  { title: "Markdown", icon: IconKeys.markdown },
];

export const projects = [
  {
    img: "/img/PickUp.png",
    title: "PickUp",
    link: "https://lareview2.netlify.app/",
    description: "Aplicación para compartir y descubrir críticas de cine, con perfiles, feed y comunidades. Autenticación y datos con MongoDB.",
    technologies: [
      { icon: IconKeys.html },
      { icon: IconKeys.css },
      { icon: IconKeys.javaScript },
      { icon: IconKeys.mongodb },
      { icon: IconKeys.express },
      { icon: IconKeys.react },
      { icon: IconKeys.nodejs }
    ],
  },
  {
    img: "/img/LaPremier.png",
    title: "LaPremiere",
    link: "https://lapremiere.netlify.app/",
    description: "Cines y cartelera: descubre estrenos y comparte reseñas. Autenticación de usuarios y gestión de datos con MongoDB.",
    technologies: [
      { icon: IconKeys.html },
      { icon: IconKeys.css },
      { icon: IconKeys.javaScript },
      { icon: IconKeys.mongodb },
      { icon: IconKeys.express },
      { icon: IconKeys.react },
      { icon: IconKeys.nodejs }
    ],
  },
  {
    img: "/img/Solentine.png",
    title: "Solentine — Control de datos",
    link: "https://solentine.netlify.app/",
    description: "Administrador de tareas con autenticación y panel de control. Datos gestionados en MongoDB.",
    technologies: [
      { icon: IconKeys.html },
      { icon: IconKeys.css },
      { icon: IconKeys.javaScript },
      { icon: IconKeys.mongodb },
      { icon: IconKeys.express },
      { icon: IconKeys.react },
      { icon: IconKeys.nodejs }
    ],
  },
  {
    img: "/img/Deborah.png",
    title: "Deborah — Portfolio",
    link: "https://deborah-martin-redondo.netlify.app/",
    description: "Página personal con despliegue en Netlify y contenido editable.",
    technologies: [
      { icon: IconKeys.html },
      { icon: IconKeys.css },
      { icon: IconKeys.javaScript },
      { icon: IconKeys.github },
      { icon: IconKeys.astro },
      { icon: IconKeys.netlify },
      { icon: IconKeys.markdown }
    ],
  },
];

export const certificates = [
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
    title: "PHP avanzado",
    issuer: "LinkedIn",
    date: "feb. 2025",
    skills: ["PHP"],
    credential: "https://www.linkedin.com/learning/certificates/d615d458e27a61598bd4ae0f045bcba0b6aa0825bf78e34aeeb95fcbdd7d6ffb"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
    title: "PHP esencial",
    issuer: "LinkedIn",
    date: "feb. 2025",
    skills: ["PHP"],
    credential: "https://www.linkedin.com/learning/certificates/45cd59aa99d08ff173a9add9f50824922ff645aa3af89448c655997c68260ad6"
  },
  {
    logo: "https://res.cloudinary.com/de0ld2xax/image/upload/v1739124084/descarga_oux27a.png",
    title: "MAD WD FT 2024-10-14 ES (Web Development Bootcamp)",
    issuer: "Ironhack",
    date: "dic. 2024",
    skills: ["CSS","Node.js","JavaScript","Trabajo en equipo","HTML5","Express.js","React.js"],
    credential: "https://drive.google.com/file/d/1Sd3I3Uo1v8QvWNShVIQjdogwiqjAILXI/view"
  },
  {
    logo: "https://agilar.com/images/logos/agilar-color.svg",
    title: "Certified Scrum Product Owner® (CSPO®)",
    issuer: "Agilar Spain",
    date: "jun. 2021",
    skills: ["Metodologías Agile y Waterfall","Roadmap","Product Owner","Descubrimiento de producto","Scrum","Desarrollo de software"],
    credential: "https://drive.google.com/file/d/1I5_WT9vUVTgRh-WupCQO16FmeSY0oRb9/view"
  }
];
