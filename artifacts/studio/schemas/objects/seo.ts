import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta title",
      type: "string",
      description: "Overrides the page title in search results (~60 chars).",
      validation: (r) => r.max(70),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta description",
      type: "text",
      rows: 3,
      description: "Overrides the excerpt/summary for search and social (~160 chars).",
      validation: (r) => r.max(200),
    }),
    defineField({
      name: "ogImageUrl",
      title: "Social share image URL",
      type: "url",
      description: "Optional. Falls back to the hero image when empty.",
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      initialValue: false,
    }),
  ],
});
