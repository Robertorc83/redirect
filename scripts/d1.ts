import { spawnSync } from "node:child_process";

import { accountId, databaseId } from "../cloudflare.resources";

const remote = process.argv.includes("--remote");
export const target = remote ? "the live database" : "the local database";

/** Uses the local database unless the script was started with --remote. */
export function d1(command: string[], ...options: string[]) {
  const { status } = spawnSync(
    "cf",
    ["d1", ...command, databaseId, ...options, ...(remote ? [] : ["--local"])],
    {
      stdio: ["inherit", "ignore", "inherit"],
      env: { ...process.env, CLOUDFLARE_ACCOUNT_ID: accountId },
    },
  );
  if (status !== 0) process.exit(status ?? 1);
}

export function quote(value: string | number | boolean): string {
  return typeof value === "string" ? `'${value.replaceAll("'", "''")}'` : String(Number(value));
}
