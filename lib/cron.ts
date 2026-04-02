/**
 * Example cron handler that imports from @/db.
 * This import path causes "No such module db" on 0.0.35+.
 */
import { env } from "cloudflare:workers";
import { getDb, schema } from "@/db";

export async function handleCron(): Promise<void> {
  const db = getDb(env.DB);
  const users = await db.select().from(schema.users).limit(1);
  console.log(`Cron: found ${users.length} users`);
}
