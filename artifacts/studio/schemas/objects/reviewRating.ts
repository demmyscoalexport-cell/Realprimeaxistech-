import { defineField } from "sanity";

/** Shared array member for review sub-scores. */
export const reviewRatingMember = {
  type: "object" as const,
  title: "Sub-rating",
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
};
