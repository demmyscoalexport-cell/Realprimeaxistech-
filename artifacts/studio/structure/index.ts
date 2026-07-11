import type { StructureResolver } from "sanity/structure";

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title("Newsroom")
    .items([
      S.listItem()
        .title("Articles")
        .child(
          S.list()
            .title("Articles")
            .items([
              S.listItem()
                .title("All articles")
                .child(
                  S.documentTypeList("article")
                    .title("All articles")
                    .defaultOrdering([
                      { field: "publishedAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Breaking")
                .child(
                  S.documentList()
                    .title("Breaking")
                    .filter('_type == "article" && isBreaking == true')
                    .defaultOrdering([
                      { field: "publishedAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Featured")
                .child(
                  S.documentList()
                    .title("Featured")
                    .filter('_type == "article" && isFeature == true')
                    .defaultOrdering([
                      { field: "publishedAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("With podcast")
                .child(
                  S.documentList()
                    .title("With podcast")
                    .filter(
                      '_type == "article" && defined(podcastAudioUrl)',
                    )
                    .defaultOrdering([
                      {
                        field: "podcastGeneratedAt",
                        direction: "desc",
                      },
                    ]),
                ),
            ]),
        ),
      S.listItem()
        .title("Reviews")
        .child(
          S.documentTypeList("review")
            .title("Reviews")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Videos")
        .child(
          S.documentTypeList("video")
            .title("Videos")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.divider(),
      S.listItem()
        .title("Authors")
        .child(S.documentTypeList("author").title("Authors")),
      S.listItem()
        .title("Categories")
        .child(
          S.documentTypeList("category")
            .title("Categories")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.divider(),
      S.listItem()
        .title("Newsletters")
        .child(S.documentTypeList("newsletter").title("Newsletters")),
      S.listItem()
        .title("Subscribers")
        .child(
          S.documentTypeList("newsletterSubscriber")
            .title("Subscribers")
            .defaultOrdering([{ field: "createdAt", direction: "desc" }]),
        ),
    ]);
