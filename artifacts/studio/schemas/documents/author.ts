import { defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "Author",
  type: "document",
  groups: [
    { name: "profile", title: "Profile", default: true },
    { name: "media", title: "Media" },
    { name: "social", title: "Social" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "profile",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "profile",
      options: { source: "name", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "role",
      title: "Role / Title",
      type: "string",
      group: "profile",
      description: "e.g. Senior AI Reporter, Editor-in-Chief",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "bio",
      title: "Short bio",
      type: "text",
      rows: 3,
      group: "profile",
    }),
    defineField({
      name: "avatar",
      title: "Avatar",
      type: "image",
      group: "media",
      options: { hotspot: true },
    }),
    defineField({
      name: "avatarUrl",
      title: "Avatar URL (fallback)",
      type: "string",
      group: "media",
    }),
    defineField({
      name: "twitter",
      title: "X / Twitter handle",
      type: "string",
      group: "social",
      description: "Without the @",
    }),
    defineField({
      name: "linkedin",
      title: "LinkedIn URL",
      type: "url",
      group: "social",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "avatar" },
  },
});
