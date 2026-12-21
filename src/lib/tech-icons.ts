import cssLogo from "../icons/css.svg?raw";
import htmlLogo from "../icons/html-5-svgrepo-com.svg?raw";
import javascriptLogo from "../icons/javascript-svgrepo-com.svg?raw";
import phpLogo from "../icons/php-svgrepo-com.svg?raw";
import pythonLogo from "../icons/python-svgrepo-com.svg?raw";
import typescriptLogo from "../icons/typescript-svgrepo-com.svg?raw";
import laravelLogo from "../icons/laravel-svgrepo-com.svg?raw";
import tailwindLogo from "../icons/tailwind-svgrepo-com.svg?raw";
import vueLogo from "../icons/vue-svgrepo-com.svg?raw";
import reactLogo from "../icons/reactjs-svgrepo-com.svg?raw";
import nodeLogo from "../icons/node2-svgrepo-com.svg?raw";
import expressLogo from "../icons/express-svgrepo-com.svg?raw";
import astroLogo from "../icons/astro-svgrepo-com.svg?raw";
import bootstrapLogo from "../icons/bootstrap-svgrepo-com.svg?raw";
import nextLogo from "../icons/light-next-svgrepo-com.svg?raw";
import nuxtLogo from "../icons/nuxt-svgrepo-com.svg?raw";
import mysqlLogo from "../icons/mysql-logo-svgrepo-com.svg?raw";
import postgresqlLogo from "../icons/postgresql-svgrepo-com.svg?raw";
import sqliteLogo from "../icons/sqlite-svgrepo-com.svg?raw";
import prismaLogo from "../icons/light-prisma-svgrepo-com.svg?raw";
import wordpressLogo from "../icons/wordpress.svg?raw";
import strapiLogo from "../icons/strapi.svg?raw";
import linuxLogo from "../icons/linux.svg?raw";
import windowsLogo from "../icons/windows.svg?raw";
import awsLogo from "../icons/aws.svg?raw";
import cloudflareLogo from "../icons/cloudflare.svg?raw";
import vercelLogo from "../icons/vercel.svg?raw";
import gitLogo from "../icons/git.svg?raw";
import dockerLogo from "../icons/docker.svg?raw";
import githubActionsLogo from "../icons/githubactions.svg?raw";
import postmanLogo from "../icons/postman.svg?raw";
import gitlabLogo from "../icons/gitlab.svg?raw";
import tauriLogo from "../icons/tauri.svg?raw";
import rustLogo from "../icons/rust-svgrepo-com.svg?raw";
import threeLogo from "../icons/threejs.svg?raw";

/**
 * Fuente única de tecnologías: la usa la sección Habilidades (por categoría)
 * y los proyectos (por nombre, vía `techIcons`).
 */
export const skillCategories = [
  {
    title: "Lenguajes de Programación",
    items: [
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "PHP", logo: phpLogo },
      { name: "Python", logo: pythonLogo },
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "Rust", logo: rustLogo },
    ],
  },
  {
    title: "Frameworks y Librerías",
    items: [
      { name: "React", logo: reactLogo },
      { name: "Vue", logo: vueLogo },
      { name: "Laravel", logo: laravelLogo },
      { name: "Tailwind CSS", logo: tailwindLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
      { name: "Node.js", logo: nodeLogo },
      { name: "Express.js", logo: expressLogo },
      { name: "Astro", logo: astroLogo },
      { name: "Next.js", logo: nextLogo },
      { name: "Nuxt.js", logo: nuxtLogo },
      { name: "Tauri", logo: tauriLogo },
      { name: "Three.js", logo: threeLogo }
    ],
  },
  {
    title: "Bases de Datos",
    items: [
      { name: "MySQL", logo: mysqlLogo },
      { name: "PostgreSQL", logo: postgresqlLogo },
      { name: "SQLite", logo: sqliteLogo },
      { name: "Prisma Postgres", logo: prismaLogo },
    ],
  },
  {
    title: "Sistemas Operativos",
    items: [
      { name: "Linux", logo: linuxLogo },
      { name: "Windows", logo: windowsLogo },
    ],
  },
  {
    title: "Cloud",
    items: [
      { name: "AWS", logo: awsLogo },
      { name: "Cloudflare", logo: cloudflareLogo },
      { name: "Vercel", logo: vercelLogo },
    ],
  },
  {
    title: "Herramientas/DevOps",
    items: [
      { name: "Git", logo: gitLogo },
      { name: "Docker", logo: dockerLogo },
      { name: "GitHub Actions", logo: githubActionsLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "GitLab", logo: gitlabLogo },
    ],
  },
  {
    title: "CMS",
    items: [
      { name: "WordPress", logo: wordpressLogo },
      { name: "Strapi", logo: strapiLogo },
    ],
  },
] as const;

export type TechName =
  (typeof skillCategories)[number]["items"][number]["name"];

export const techIcons = Object.fromEntries(
  skillCategories.flatMap((category) =>
    category.items.map((item) => [item.name, item.logo]),
  ),
) as Record<TechName, string>;

export const isTechName = (name: string): name is TechName =>
  Object.hasOwn(techIcons, name);
