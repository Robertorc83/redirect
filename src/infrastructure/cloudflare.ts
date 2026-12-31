/**
 * On Cloudflare the app runs in a container, and worker/index.ts answers these two hosts with its
 * D1 and R2 bindings. They don't exist anywhere else.
 */
export const D1_URL = "http://d1.internal/";
export const R2_URL = "http://r2.internal/";

/** Set by the Worker when it starts the container. */
export const onCloudflare = () => process.env.ON_CLOUDFLARE === "1";
