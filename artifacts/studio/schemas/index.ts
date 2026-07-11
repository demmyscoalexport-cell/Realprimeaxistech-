import { documentTypes } from "./documents";
import { objectTypes } from "./objects";

/** Sanity schema registry for PrimeAxis Tech newsroom. */
export const schemaTypes = [...objectTypes, ...documentTypes];
