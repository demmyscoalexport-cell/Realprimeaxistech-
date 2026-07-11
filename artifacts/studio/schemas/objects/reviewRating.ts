import { defineField, defineType } from "sanity";

export const reviewRating = defineType({
  name: "reviewRating",
  title: "Sub-rating",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "score",
      title: "Score (0–10)",
      type: "number",
      validation: (r) => r.required().min(0).max(10),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "score" },
  },
});
