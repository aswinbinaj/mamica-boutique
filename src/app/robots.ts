import type { MetadataRoute } from "next";
import { STORE_CONFIG } from "@/config/store";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/account", "/order-confirmation"],
    },
    sitemap: `${STORE_CONFIG.siteUrl}/sitemap.xml`,
  };
}
