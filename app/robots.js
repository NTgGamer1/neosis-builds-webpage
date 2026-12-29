export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [],
    },
    sitemap: "https://neosis-builds-webpage.vercel.app/sitemap.xml",
  };
}
