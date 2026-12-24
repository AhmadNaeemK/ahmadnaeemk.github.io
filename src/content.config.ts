import { defineCollection } from "astro:content";
import { parseNowFile } from "./content/now-text";
import {
  createProfileSchema,
  createProjectSchema,
  createSideProjectSchema,
  educationSchema,
  experienceSchema,
  nowSchema,
  skillGroupSchema,
} from "./content/schemas";
import { strictFile } from "./content/strict-file-loader";

export const collections = {
  profile: defineCollection({
    loader: strictFile("src/content/profile.yaml"),
    schema: ({ image }) => createProfileSchema(image),
  }),
  experience: defineCollection({
    loader: strictFile("src/content/experience.yaml"),
    schema: experienceSchema,
  }),
  education: defineCollection({
    loader: strictFile("src/content/education.yaml"),
    schema: educationSchema,
  }),
  projects: defineCollection({
    loader: strictFile("src/content/projects.yaml"),
    schema: ({ image }) => createProjectSchema(image),
  }),
  sideProjects: defineCollection({
    loader: strictFile("src/content/sideProjects.yaml"),
    schema: ({ image }) => createSideProjectSchema(image),
  }),
  skills: defineCollection({
    loader: strictFile("src/content/skills.yaml"),
    schema: skillGroupSchema,
  }),
  now: defineCollection({
    loader: strictFile("src/content/now.txt", parseNowFile),
    schema: nowSchema,
  }),
};
