import { defineField, defineType } from "sanity";

export const subcategory = defineType({
  name: "subcategory",
  title: "Subcategory",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (r) => r.required().max(60),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "string",
      description: "URL-friendly id, e.g. 'llms'",
      validation: (r) =>
        r
          .required()
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
            name: "slug",
          }),
    }),
    defineField({
      name: "description",
      title: "Short description",
      type: "string",
      validation: (r) => r.max(160),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "slug" },
  },
});
