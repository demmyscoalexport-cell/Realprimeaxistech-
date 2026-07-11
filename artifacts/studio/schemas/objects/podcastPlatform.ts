import { defineField } from "sanity";

/** Shared array member for podcast platform deep links. */
export const podcastPlatformMember = {
  type: "object" as const,
  title: "Podcast platform link",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: {
        list: [
          { title: "RSS", value: "rss" },
          { title: "Spotify", value: "spotify" },
          { title: "Apple Podcasts", value: "apple" },
          { title: "YouTube", value: "youtube" },
          { title: "Other", value: "other" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    select: { title: "platform", subtitle: "url" },
  },
};
