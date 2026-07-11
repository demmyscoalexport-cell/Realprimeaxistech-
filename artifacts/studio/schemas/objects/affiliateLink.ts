import { defineField, defineType } from "sanity";

export const affiliateLink = defineType({
  name: "affiliateLink",
  title: "Affiliate link",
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
      description: 'Defaults to "Buy at Amazon" etc. on the site.',
    }),
  ],
  preview: {
    select: { title: "retailer", subtitle: "url" },
  },
});
