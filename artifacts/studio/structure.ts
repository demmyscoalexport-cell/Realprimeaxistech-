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
                  S.documentTypeList("article")
                    .title("Breaking")
                    .filter('_type == "article" && isBreaking == true')
                    .defaultOrdering([
                      { field: "publishedAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Featured")
                .child(
                  S.documentTypeList("article")
                    .title("Featured")
                    .filter('_type == "article" && isFeature == true')
                    .defaultOrdering([
                      { field: "publishedAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("With podcast")
                .child(
                  S.documentTypeList("article")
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
          S.list()
            .title("Reviews")
            .items([
              S.listItem()
                .title("All reviews")
                .child(
                  S.documentTypeList("review")
                    .title("All reviews")
                    .defaultOrdering([
                      { field: "publishedAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Best picks")
                .child(
                  S.documentTypeList("review")
                    .title("Best picks")
                    .filter('_type == "review" && isBestPick == true')
                    .defaultOrdering([{ field: "score", direction: "desc" }]),
                ),
              S.listItem()
                .title("High scores (8+)")
                .child(
                  S.documentTypeList("review")
                    .title("High scores (8+)")
                    .filter('_type == "review" && score >= 8')
                    .defaultOrdering([{ field: "score", direction: "desc" }]),
                ),
            ]),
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
        .child(
          S.list()
            .title("Newsletters")
            .items([
              S.listItem()
                .title("Publications")
                .child(
                  S.documentTypeList("newsletter").title("Publications"),
                ),
              S.listItem()
                .title("Subscribers")
                .child(
                  S.documentTypeList("newsletterSubscriber")
                    .title("Subscribers")
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
            ]),
        ),
    ]);
