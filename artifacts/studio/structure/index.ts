import type { StructureResolver } from "sanity/structure";

/**
 * Newsroom desk structure:
 * Editorial content → People & taxonomy → Audience
 */
export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title("Newsroom")
    .items([
      S.listItem()
        .title("Articles")
        .schemaType("article")
        .child(
          S.documentTypeList("article")
            .title("Articles")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Reviews")
        .schemaType("review")
        .child(
          S.documentTypeList("review")
            .title("Reviews")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Videos")
        .schemaType("video")
        .child(
          S.documentTypeList("video")
            .title("Videos")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.divider(),
      S.listItem()
        .title("Authors")
        .schemaType("author")
        .child(S.documentTypeList("author").title("Authors")),
      S.listItem()
        .title("Categories")
        .schemaType("category")
        .child(S.documentTypeList("category").title("Categories")),
      S.divider(),
      S.listItem()
        .title("Newsletters")
        .schemaType("newsletter")
        .child(S.documentTypeList("newsletter").title("Newsletters")),
      S.listItem()
        .title("Subscribers")
        .schemaType("newsletterSubscriber")
        .child(
          S.documentTypeList("newsletterSubscriber")
            .title("Newsletter subscribers")
            .defaultOrdering([{ field: "createdAt", direction: "desc" }]),
        ),
    ]);
