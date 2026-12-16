import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // The site only serves prerendered pages (the enquiry API needs no cache), so
  // the read-only static-assets cache is enough. Without it the default cache is
  // a no-op and prerendered route handlers (the Open Graph / Twitter images)
  // answer 500 because their cached output can never be read back.
  //
  // Switch to `r2IncrementalCache` (and add the R2 binding in wrangler.jsonc)
  // if pages ever need ISR / on-demand revalidation.
  incrementalCache: staticAssetsIncrementalCache,
});
