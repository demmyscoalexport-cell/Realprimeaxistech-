import { defineField } from "sanity";

/** Shared array member for category subcategories. */
export const subcategoryMember = {
  type: "object" as const,
  title: "Subcategory",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "string",
      description: "URL-friendly id, e.g. 'llms'",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Short description",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "slug" },
  },
};
