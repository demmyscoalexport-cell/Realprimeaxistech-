import { defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "media", title: "Media" },
    { name: "taxonomy", title: "Taxonomy" },
    { name: "podcast", title: "Podcast" },
    { name: "monetization", title: "Monetization" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (r) => r.required().max(140),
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
      name: "subtitle",
      title: "Subtitle / Dek",
      type: "text",
      rows: 2,
      group: "content",
      validation: (r) => r.max(220),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      group: "content",
      description: "Shown on cards and in social shares (~160 chars).",
      validation: (r) => r.required().max(280),
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "blockContent",
      group: "content",
    }),
    defineField({
      name: "keyTakeaways",
      title: "Key takeaways",
      type: "array",
      of: [{ type: "string" }],
      group: "content",
      description: "3–5 short bullets shown in the sidebar summary.",
      validation: (r) => r.max(6),
    }),
    defineField({
      name: "aiSummary",
      title: "AI summary",
      type: "text",
      rows: 4,
      group: "content",
      description: "1–2 paragraph summary shown in the AI panel. Can be auto-generated.",
    }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      group: "media",
      options: { hotspot: true },
      fields: [
        { name: "alt", type: "string", title: "Alt text" },
        { name: "credit", type: "string", title: "Photo credit" },
      ],
    }),
    defineField({
      name: "heroImageUrl",
      title: "Hero image URL (fallback)",
      type: "string",
      group: "media",
      description:
        "Optional. Used only when no Hero image is uploaded above. Useful for seeded/imported content.",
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
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
      group: "taxonomy",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "subcategorySlug",
      title: "Subcategory",
      type: "string",
      group: "taxonomy",
      description:
        "Slug of one of the parent category's subcategories (e.g. 'llms').",
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      group: "taxonomy",
      options: { layout: "tags" },
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      group: "taxonomy",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "readingMinutes",
      title: "Reading time (minutes)",
      type: "number",
      group: "taxonomy",
      validation: (r) => r.required().min(1).max(120),
      initialValue: 5,
    }),
    defineField({
      name: "isBreaking",
      title: "Breaking news",
      type: "boolean",
      group: "taxonomy",
      initialValue: false,
    }),
    defineField({
      name: "isFeature",
      title: "Featured on homepage",
      type: "boolean",
      group: "taxonomy",
      initialValue: false,
    }),
    defineField({
      name: "podcastAudioUrl",
      title: "Podcast audio URL",
      type: "url",
      group: "podcast",
      description:
        "Hosted MP3 generated from this article. Used by the site player and podcast RSS feed.",
    }),
    defineField({
      name: "podcastDurationSeconds",
      title: "Podcast duration (seconds)",
      type: "number",
      group: "podcast",
      validation: (r) => r.min(0),
    }),
    defineField({
      name: "podcastAudioBytes",
      title: "Podcast audio size (bytes)",
      type: "number",
      group: "podcast",
      validation: (r) => r.min(0),
    }),
    defineField({
      name: "podcastGeneratedAt",
      title: "Podcast generated at",
      type: "datetime",
      group: "podcast",
      description: "Timestamp of the latest ElevenLabs podcast generation.",
    }),
    defineField({
      name: "podcastScript",
      title: "Podcast script",
      type: "text",
      rows: 8,
      group: "podcast",
      description:
        "Narration script sent to ElevenLabs. Regeneration can overwrite this field.",
    }),
    defineField({
      name: "podcastPlatforms",
      title: "Podcast platform links",
      type: "array",
      of: [
        {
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
        },
      ],
      group: "podcast",
    }),
    defineField({
      name: "affiliateLinks",
      title: "Affiliate buy links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "retailer",
              title: "Retailer",
              type: "string",
              options: {
                list: [
                  { title: "Amazon", value: "amazon" },
                  { title: "Best Buy", value: "bestbuy" },
                  { title: "B&H Photo", value: "bh" },
                  { title: "Other", value: "other" },
                ],
              },
              validation: (r) => r.required(),
            }),
            defineField({
              name: "url",
              title: "Affiliate URL",
              type: "url",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "label",
              title: "Button label (optional)",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "retailer", subtitle: "url" },
          },
        },
      ],
      group: "monetization",
      description:
        "Optional retailer links for buying guides. Shown as buy buttons in the article sidebar.",
    }),
    defineField({
      name: "isSponsored",
      title: "Sponsored content",
      type: "boolean",
      group: "monetization",
      description: "When enabled, a “Sponsored” label appears on the article.",
      initialValue: false,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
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
      subtitle: "category.name",
      media: "heroImage",
    },
  },
});
