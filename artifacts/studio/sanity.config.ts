import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";
import { deskStructure } from "./structure";

export default defineConfig({
  name: "primeaxis",
  title: "PrimeAxis Tech Newsroom",
  projectId: "jyppkgsk",
  dataset: "production",
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: deskStructure,
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
