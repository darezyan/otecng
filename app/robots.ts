import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Search, filter, sort and paging combinations are endless and each one
        // is a server render; category/brand listings stay crawlable.
        disallow: [
          "/api/",
          "/cart",
          "/checkout",
          "/og",
          "/products?*q=",
          "/products?*price=",
          "/products?*size=",
          "/products?*sort=",
          "/products?*page=",
        ],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
