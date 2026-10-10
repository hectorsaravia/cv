import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const experience = defineCollection({
  loader: glob({ base: "./src/content/experience", pattern: "**/*.md" }),
  schema: z.object({
    name: z.string(),
    organisation: z.string(),
    location: z.string(),
    start: z.string(),
    datetimeStart: z.coerce.date(),
    end: z.string(),
    datetimeEnd: z.coerce.date().optional(),
    logo: z.string(),
    order: z.number(),
  }),
});

export const collections = { experience };
