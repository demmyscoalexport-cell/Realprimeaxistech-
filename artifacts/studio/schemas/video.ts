import { defineField, defineType } from "sanity";

export const video = defineType({
  name: "video",
  title: "Video",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "media", title: "Media" },
    { name: "taxonomy", title: "Taxonomy" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      group: "content",
      validation: (r) => r.required().max(400),
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      group: "media",
      options: { hotspot: true },
    }),
    defineField({
      name: "thumbnailUrl",
      title: "Thumbnail URL (fallback)",
      type: "string",
      group: "media",
    }),
    defineField({
      name: "videoUrl",
      title: "Video URL",
      type: "url",
      group: "media",
      description:
        "Direct MP4 URL or YouTube / Vimeo embed URL. Switch to Mux later for HLS streaming.",
    }),
    defineField({
      name: "duration",
      title: "Duration (seconds)",
      type: "number",
      group: "media",
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "taxonomy",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      group: "taxonomy",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "description",
      media: "thumbnail",
      duration: "duration",
    },
    prepare({ title, subtitle, media, duration }) {
      const mins =
        typeof duration === "number" && duration > 0
          ? `${Math.round(duration / 60)} min`
          : null;
      return {
        title: title || "Untitled video",
        subtitle: [mins, subtitle].filter(Boolean).join(" — "),
        media,
      };
    },
  },
});
