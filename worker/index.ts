import { DurableObject, WorkerEntrypoint } from "cloudflare:workers";

const PORT = 3000;
const SLEEP_AFTER_MS = 15 * 60 * 1000;
const STARTUP_ATTEMPTS = 150;
const SHUTDOWN_MS = 10 * 1000;
const SIGTERM = 15;

/** Lets the container query D1. Only reachable from inside the container. */
export class D1Gateway extends WorkerEntrypoint<Env> {
  async fetch(request: Request): Promise<Response> {
    const { sql, params } = await request.json<{ sql: string; params: unknown[] }>();
    try {
      return Response.json(
        await this.env.DB.prepare(sql)
          .bind(...params)
          .raw(),
      );
    } catch (error) {
      return new Response(String(error), { status: 500 });
    }
  }
}

/** Lets the container store and read photos in R2. Only reachable from inside the container. */
export class R2Gateway extends WorkerEntrypoint<Env> {
  async fetch(request: Request): Promise<Response> {
    const key = new URL(request.url).pathname.slice(1);
    if (request.method === "PUT") {
      await this.env.PHOTOS.put(key, await request.arrayBuffer());
      return new Response(null, { status: 204 });
    }
    const photo = await this.env.PHOTOS.get(key);
    return photo ? new Response(photo.body) : new Response(null, { status: 404 });
  }
}

/** Starts the Next.js container on demand and forwards requests to it. */
export class App extends DurableObject<Env> {
  private ready?: Promise<void>;

  /** A deploy leaves the old container running, so it has to be stopped here. */
  private async stopIfOutdated(image: string): Promise<void> {
    const container = this.ctx.container!;
    const running = await container.inspect();
    // The image is empty while a container is still starting.
    if (!running?.image || running.image === image) return;
    container.signal(SIGTERM);
    await Promise.race([container.monitor().catch(() => {}), scheduler.wait(SHUTDOWN_MS)]);
    if (container.running) await container.destroy();
  }

  private async start(): Promise<void> {
    const container = this.ctx.container!;
    const image = container.images.app;
    if (container.running) await this.stopIfOutdated(image);
    if (!container.running) {
      await container.interceptOutboundHttp("d1.internal", this.ctx.exports.D1Gateway({}));
      await container.interceptOutboundHttp("r2.internal", this.ctx.exports.R2Gateway({}));
      container.start({
        image,
        instance: "basic",
        enableInternet: false,
        env: { ON_CLOUDFLARE: "1", SESSION_SECRET: this.env.SESSION_SECRET },
      });
    }
    // When the container stops or crashes, the next request starts it again.
    container
      .monitor()
      .catch((error) => console.error("Container stopped", error))
      .finally(() => (this.ready = undefined));
    await container.setInactivityTimeout(SLEEP_AFTER_MS);

    for (let attempt = 0; attempt < STARTUP_ATTEMPTS; attempt++) {
      try {
        const response = await container
          .getTcpPort(PORT)
          .fetch("http://container/icon.svg", { signal: AbortSignal.timeout(1000) });
        await response.body?.cancel();
        if (response.ok) return;
      } catch {
        // Not listening yet.
      }
      await scheduler.wait(200);
    }
    throw new Error("The app did not start in time.");
  }

  async fetch(request: Request): Promise<Response> {
    this.ready ??= this.start().catch((error) => {
      this.ready = undefined;
      throw error;
    });
    await this.ready;

    // TLS ends here, so tell Next.js the public address. It checks form posts against it.
    const url = new URL(request.url);
    const headers = new Headers(request.headers);
    headers.set("X-Forwarded-Host", url.host);
    headers.set("X-Forwarded-Proto", url.protocol.slice(0, -1));
    url.protocol = "http:";
    return this.ctx
      .container!.getTcpPort(PORT)
      .fetch(new Request(url, new Request(request, { headers })));
  }
}

export default {
  // One instance, because Next.js keeps its cache in memory and edits must clear all of it.
  fetch: (request, env) => env.APP.getByName("app").fetch(request),
} satisfies ExportedHandler<Env>;
