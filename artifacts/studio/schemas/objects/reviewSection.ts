import { defineField, defineType } from "sanity";

export const reviewSection = defineType({
  name: "reviewSection",
  title: "Review section",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "text",
      rows: 5,
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    select: { title: "heading", subtitle: "body" },
  },
});
