import { defineConfig } from "vite";

const origin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : process.env.VERCEL_URL
      ? "https://" + process.env.VERCEL_URL
      : "");

export default defineConfig({
  plugins: [
    {
      name: "fasado-social-url",
      transformIndexHtml(html) {
        if (!origin) return html;
        const cover = new URL("/images/social.jpg", origin);
        return html.replace(
          'content="/images/social.jpg"',
          'content="' + cover.href + '"',
        );
      },
    },
  ],
});
