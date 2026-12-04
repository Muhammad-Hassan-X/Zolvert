/** Serialises JSON-LD safely for a <script> tag. */
export const jsonLdScript = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
