import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // Uncomment to use R2 for the incremental cache (requires the
  // NEXT_INC_CACHE_R2_BUCKET binding in wrangler.jsonc):
  // incrementalCache: r2IncrementalCache,
});
