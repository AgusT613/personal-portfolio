import type { IProjectData } from "../types";

export const PROJECTS_DATA: IProjectData[] = [
  {
    id: "homebanking",
    name: "ITBANK Homebanking",
    translationId: "homebanking",
    technologies: [
      { icon: "logos:nextjs-icon", label: "NextJS" },
      { icon: "logos:fastapi", label: "FastAPI" },
      { icon: "logos:sqlite", label: "SQLite3" },
      { icon: "logos:postgresql", label: "PostgreSQL" },
      { icon: "logos:tailwindcss", label: "TailwindCSS" },
      { icon: "logos:docker", label: "Docker" },
    ],
    image: "/projects/itbank_homebanking/preview.png",
    links: [
      {
        href: "https://github.com/AgusT613/itba_full_stack_front",
        type: "github-front",
      },
      {
        href: "https://github.com/AgusT613/itba-full-stack-back-fastapi",
        type: "github-back",
      },
      {
        href: "https://itba-full-stack-proyecto.vercel.app/",
        type: "live",
      },
    ],
  },
  {
    id: "pokedex",
    name: "Pokedex",
    translationId: "pokedex",
    technologies: [
      { icon: "logos:svelte", label: "Svelte" },
      { icon: "logos:tailwindcss", label: "TailwindCSS" },
      { icon: "logos:python", label: "Python" },
      { icon: "logos:fastapi", label: "FastAPI" },
      { icon: "logos:postgresql", label: "PostgreSQL" },
      { icon: "logos:docker", label: "Docker" },
    ],
    image: "/projects/pokedex/preview.png",
    links: [
      {
        href: "https://github.com/AgusT613/fiuba-ids-tp2-frontend",
        type: "github-front",
      },
      {
        href: "https://github.com/AgusT613/fiuba-ids-tp2-backend",
        type: "github-back",
      },
      {
        href: "https://fiuba-ids-tp2-frontend-phi.vercel.app/", 
        type: "live",
      }
    ],
  },
  {
    id: "ecommerce",
    name: "ECommy",
    translationId: "ecommerce",
    technologies: [
      { icon: "logos:typescript", label: "TypeScript" },
      { icon: "logos:react", label: "ReactJS" },
      { icon: "logos:css-3", label: "CSS Modules" },
    ],
    image: "/projects/ecommerce/preview.png",
    links: [
      {
        href: "https://github.com/AgusT613/ecommerce-react",
        type: "github-front",
      },
      {
        href: "https://eccomy-ecommerce-react.netlify.app/",
        type: "live",
      },
    ],
  },
  {
    id: "donBosco",
    name: "Don Bosco Labs",
    translationId: "donBosco",
    technologies: [
      { icon: "logos:typescript", label: "TypeScript" },
      { icon: "logos:react", label: "ReactJS" },
      { icon: "logos:tailwindcss-icon", label: "TailwindCSS" },
      { icon: "logos:express", label: "ExpressJS" },
      { icon: "logos:docker", label: "Docker" },
      { icon: "logos:postgresql", label: "PostgreSQL" },
    ],
    image: "/projects/don_bosco_labs/preview.png",
    links: [
      {
        href: "https://github.com/AgusT613/don_bosco_labs_front",
        type: "github-front",
      },
      {
        href: "https://github.com/AgusT613/don_bosco_labs_back",
        type: "github-back",
      },
      {
        href: "https://don-bosco-labs-front.netlify.app/",
        type: "live",
      },
    ],
  },
  {
    id: "bancoPotencia",
    nameKey: "project.bancoPotencia.title",
    translationId: "bancoPotencia",
    technologies: [
      { icon: "logos:python", label: "Python" },
      { icon: "logos:qt", label: "PyQt" },
      { icon: "simple-icons:micropython", label: "MicroPython" },
    ],
    image: "fallback",
    links: [
      {
        href: "https://github.com/AgusT613/desktop-pyqt-esp32-banco-potencia",
        type: "github-repo",
      },
      // TODO: Add link to youtube video
      // {
      //   href: "",
      //   type: "demo", 
      // }
    ],
  },
  // TODO: Decide to include this or not in future releases
  // {
  //   id: "animeSearch",
  //   nameKey: "project.animeSearch.title",
  //   translationId: "animeSearch",
  //   technologies: [
  //     { icon: "logos:nextjs", label: "NextJS" },
  //     { icon: "logos:css-3", label: "CSS Modules" },
  //   ],
  //   image: "fallback",
  //   links: [
  //     {
  //       href: "https://github.com/AgusT613/consumet-series-search-app",
  //       type: "github-front",
  //     },
  //     // TODO: Add link to deployed web app
  //     // {
  //     //   href: "", 
  //     //   type: "live",
  //     // }
  //   ],
  // },
  // TODO: Decide to include this or not in future releases
  // {
  //   id: "contadorBobinador",
  //   nameKey: "project.contadorBobinador.title",
  //   translationId: "contadorBobinador",
  //   technologies: [
  //     { icon: "logos:arduino", label: "Arduino" },
  //     { icon: "simple-icons:cplusplus", label: "C++" },
  //   ],
  //   image: "fallback",
  //   links: [
  //     // TODO: Add link to code repo
  //     // {
  //     //   href: "", 
  //     //   type: "github-repo"
  //     // },
  //     // TODO: Add link to youtube video
  //     // {
  //     //   href: "", 
  //     //   type: "demo"
  //     // }
  //   ],
  // },
];
