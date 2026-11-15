import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "BulkReviewer", short_name: "BulkReviewer", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#2563eb", icons: [] };
}
