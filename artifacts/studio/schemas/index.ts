import { category } from "./category";
import { author } from "./author";
import { article } from "./article";
import { review } from "./review";
import { video } from "./video";
import { newsletter } from "./newsletter";
import { newsletterSubscriber } from "./newsletterSubscriber";
import { blockContent } from "./blockContent";
import { objectTypes } from "./objects";

export const schemaTypes = [
  ...objectTypes,
  blockContent,
  category,
  author,
  article,
  review,
  video,
  newsletter,
  newsletterSubscriber,
];
