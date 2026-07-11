import { defineField } from "sanity";

/** Shared array member for longform review sections. */
export const reviewSectionMember = {
  type: "object" as const,
  title: "Review section",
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
    select: { title: "heading" },
  },
};
