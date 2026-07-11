import { category } from "./category";
import { author } from "./author";
import { article } from "./article";
import { review } from "./review";
import { video } from "./video";
import { newsletter } from "./newsletter";
import { newsletterSubscriber } from "./newsletterSubscriber";
import { blockContent } from "./blockContent";

/**
 * PrimeAxis Sanity schema registry.
 *
 * Document field names are stable for the API layer in
 * artifacts/api-server/src/lib/sanity.ts. Shared nested shapes live under
 * ./objects and are reused as inline object members (compatible with
 * existing `_type: "object"` content).
 */
export const schemaTypes = [
  blockContent,
  category,
  author,
  article,
  review,
  video,
  newsletter,
  newsletterSubscriber,
];
