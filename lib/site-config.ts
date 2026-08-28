/**
 * Locale-independent site facts. Copy/translated strings live in
 * lib/dictionaries/{en,sv}.ts instead.
 */
export const siteConfig = {
  name: "BlueFlow Agency",
  shortName: "BlueFlow",
  email: "hello@blueflowagency.com",
  get siteUrl() {
    return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  },
};
