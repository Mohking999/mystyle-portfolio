// Structural project data. Translated text (title, problem, description, role)
// lives in src/i18n/locales/*.json under projects.<id> and is looked up by id
// in the Projects section — this file only holds facts that don't change per language.
export const PROJECTS = [
  {
    id: "mystyle",
    category: ["saas", "web"],
    status: "completed",
    stack: ["React", "TypeScript", "Tailwind CSS", "Express", "Prisma"],
    github: "https://github.com/Mohking999/my-style-sample",
    live: "https://mystyledz.online/",
    screenshots: [
      {
        src: new URL("../../asstes/projects/mystyle.png", import.meta.url).href,
        title: "storefront",
      },
    ],
  },
  {
    id: "dearbook",
    category: ["web"],
    status: "completed",
    stack: ["JavaScript", "HTML", "CSS", "Cloudflare Workers", "Cloudflare D1"],
    github: null,
    live: "https://dearbook.store/",
    screenshots: [
      {
        src: new URL("../../asstes/projects/dearbook_home.jpg", import.meta.url).href,
        title: "home",
      },
      {
        src: new URL("../../asstes/projects/dearbook_shop.jpg", import.meta.url).href,
        title: "shop",
      },
    ],
  },
  {
    id: "crm",
    category: ["saas", "web"],
    status: "completed",
    stack: ["React", "TypeScript", "Tailwind CSS", "Prisma", "Vite"],
    github: "https://github.com/Mohking999/CRM",
    live: "https://crm-plum-seven-22.vercel.app/",
    screenshots: [
      {
        src: new URL("../../asstes/projects/crm.png", import.meta.url).href,
        title: "workspace",
      },
    ],
  },
  {
    id: "mohamed_service",
    category: ["web"],
    status: "completed",
    stack: ["PHP", "MySQL"],
    github: null,
    live: "https://mohking999.github.io/welcome/",
    screenshots: [
      {
        src: new URL("../../asstes/projects/mohamed_service.png", import.meta.url).href,
        title: "landing",
      },
    ],
  },
  {
    id: "resto",
    category: ["web"],
    status: "completed",
    stack: ["PHP", "HTML", "CSS", "JavaScript"],
    github: null,
    live: "https://restoalsalamelbayadh.online/",
    screenshots: [
      {
        src: new URL("../../asstes/projects/resto.png", import.meta.url).href,
        title: "home",
      },
    ],
  },
  {
    id: "adhahi",
    category: ["web", "mobile"],
    status: "concept",
    stack: ["React", "TypeScript", "Kotlin"],
    github: "https://github.com/Mohking999/frontend-suggest",
    live: "https://mohking999.github.io/frontend/",
    screenshots: [
      {
        src: new URL("../../asstes/projects/adhahi.png", import.meta.url).href,
        title: "preview",
      },
    ],
  },
  {
    id: "gestionsalles",
    category: ["web", "java"],
    status: "completed",
    stack: ["PHP 8.2+", "MySQL", "PDO"],
    github: "https://github.com/Mohking999/reservesite",
    live: "https://reservesite.liveblog365.com/login.php",
    screenshots: [
      {
        src: new URL("../../asstes/projects/gestionsalles.png", import.meta.url).href,
        title: "dashboard",
      },
      {
        src: new URL("../../asstes/projects/gestionsalles_login.png", import.meta.url).href,
        title: "login",
      },
    ],
  },
  {
    id: "salle_de_fetes",
    category: ["desktop"],
    status: "completed",
    stack: ["JavaScript", "Electron"],
    github: "https://github.com/Mohking999/salle_de_fetes.git",
    live: null,
    screenshots: [
      {
        src: new URL("../../asstes/salle de fate/Screenshot (72).png", import.meta.url).href,
        title: "calendar",
      },
      {
        src: new URL("../../asstes/salle de fate/Screenshot (74).png", import.meta.url).href,
        title: "new_reservation",
      },
      {
        src: new URL("../../asstes/salle de fate/Screenshot (75).png", import.meta.url).href,
        title: "kitchen_labs",
      },
      {
        src: new URL("../../asstes/salle de fate/Screenshot (76).png", import.meta.url).href,
        title: "identity_cards",
      },
      {
        src: new URL("../../asstes/salle de fate/Screenshot (73).png", import.meta.url).href,
        title: "revenue",
      },
      {
        src: new URL("../../asstes/salle de fate/Screenshot (77).png", import.meta.url).href,
        title: "calendar_detail",
      },
    ],
  },
  {
    id: "zira3i",
    category: ["web", "saas"],
    status: "completed",
    stack: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/Mohking999/zira3i.git",
    live: "https://zira3i-ai-cyber-agronomic-plant-doc.vercel.app/",
    previewLinks: [
      {
        label: "v1",
        url: "https://zira3i-ai-cyber-agronomic-plant-doc.vercel.app/",
      },
      {
        label: "v2",
        url: "https://zira3i-ai-cyber-agronomic-plant-doc.vercel.app/",
      },
    ],
    screenshots: [
      {
        src: new URL("../../asstes/projects/zira3i.png", import.meta.url).href,
        title: "dashboard",
      },
    ],
  },
  {
    id: "PHONE_STORE",
    category: ["web", "saas"],
    status: "completed",
    stack: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com/Mohking999/phone-store.git",
    live: "https://pixel-perfect-cyan-five.vercel.app/",
    screenshots: [
      {
        src: new URL("../../asstes/projects/phone_store.png", import.meta.url).href,
        title: "storefront",
      },
    ],
  },
];

export const FILTERS = ["all", "web", "desktop", "mobile", "saas", "java"];
