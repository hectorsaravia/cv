import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const roleEntry = z.object({
  name: z.string(),
  organisation: z.string(),
  location: z.string(),
  start: z.string().optional(),
  datetimeStart: z.coerce.date().optional(),
  end: z.string(),
  datetimeEnd: z.coerce.date().optional(),
  logo: z.string(),
  order: z.number(),
});

const experience = defineCollection({
  loader: glob({ base: "./src/content/experience", pattern: "**/*.md" }),
  schema: roleEntry.extend({
    start: z.string(),
    datetimeStart: z.coerce.date(),
  }),
});

const education = defineCollection({
  loader: glob({ base: "./src/content/education", pattern: "**/*.md" }),
  schema: roleEntry,
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    tech: z.array(z.string()).min(1),
    order: z.number(),
    url: z.url().optional(),
    image: z.string().optional(),
  }),
});

export const collections = { experience, education, projects };
