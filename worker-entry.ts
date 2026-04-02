/**
 * Custom worker entry point.
 * Re-exports the vinext App Router handler + adds a scheduled export.
 * The `import from "@/lib/cron"` (which imports `@/db`) causes
 * "No such module db" on vinext 0.0.35+.
 */
export { default } from "vinext/server/app-router-entry";

import { handleCron } from "@/lib/cron";

export const scheduled = async (event: { cron: string }): Promise<void> => {
  await handleCron();
};
