import { defineField, defineType } from "sanity";

export const podcastPlatformLink = defineType({
  name: "podcastPlatformLink",
  title: "Podcast platform link",
  type: "object",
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
});
