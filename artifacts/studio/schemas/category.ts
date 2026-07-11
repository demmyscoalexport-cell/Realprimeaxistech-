import { defineField, defineType } from "sanity";
import { subcategoryMember } from "./objects";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  groups: [
    { name: "basics", title: "Basics", default: true },
    { name: "taxonomy", title: "Subcategories" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "basics",
      validation: (r) => r.required().max(40),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "basics",
      options: { source: "name", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
      group: "basics",
      validation: (r) => r.required().max(220),
    }),
    defineField({
      name: "accentColor",
      title: "Accent color (hex)",
      type: "string",
      group: "basics",
      description: "Used for chips, dots, and section accents. Example: #00d2ff",
      validation: (r) =>
        r.required().regex(/^#[0-9A-Fa-f]{6}$/, { name: "hex color" }),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      group: "basics",
      initialValue: 0,
    }),
    defineField({
      name: "subcategories",
      title: "Subcategories",
      type: "array",
      group: "taxonomy",
      of: [subcategoryMember],
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "description" },
  },
});
