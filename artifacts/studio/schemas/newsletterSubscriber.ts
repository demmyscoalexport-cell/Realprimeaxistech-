import { defineField, defineType } from "sanity";

export const newsletterSubscriber = defineType({
  name: "newsletterSubscriber",
  title: "Newsletter Subscriber",
  type: "document",
  fields: [
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (r) => r.required().email(),
    }),
    defineField({
      name: "newsletterSlug",
      title: "Newsletter slug",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "createdAt",
      title: "Created at",
      type: "datetime",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "source",
      title: "Source",
      type: "string",
      initialValue: "site",
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "createdAtDesc",
      by: [{ field: "createdAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "email",
      subtitle: "newsletterSlug",
      createdAt: "createdAt",
    },
    prepare({ title, subtitle, createdAt }) {
      return {
        title: title || "Unknown subscriber",
        subtitle: [subtitle, createdAt].filter(Boolean).join(" · "),
      };
    },
  },
});
