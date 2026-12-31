import assert from "node:assert/strict";

import sharp from "sharp";

/** Logs in, uploads a photo and adds a product on a running site. For disposable databases only. */
const site = new URL(process.argv[2]);
const { ADMIN_EMAIL = "", ADMIN_PASSWORD = "" } = process.env;
let cookie = "";

async function request(path: string, init: RequestInit = {}) {
  const headers = { Origin: site.origin, Cookie: cookie };
  return fetch(new URL(path, site), { redirect: "manual", ...init, headers });
}

/** Posts a form the way a browser without JavaScript does. */
async function submit(path: string, fields: Record<string, string>) {
  const page = await (await request(path)).text();
  const form = page.match(/<form(?:(?!<\/form>)[\s\S])*\$ACTION_KEY[\s\S]*?<\/form>/)?.[0];
  assert.ok(form, `${path} has no form`);
  const decode = (text: string) => text.replaceAll("&quot;", '"').replaceAll("&amp;", "&");
  const body = new FormData();
  for (const [input] of form.matchAll(/<input[^>]*type="hidden"[^>]*>/g)) {
    const name = input.match(/ name="([^"]*)"/)?.[1];
    if (name) body.set(decode(name), decode(input.match(/ value="([^"]*)"/)?.[1] ?? ""));
  }
  for (const [name, value] of Object.entries(fields)) body.set(name, value);
  return request(path, { method: "POST", body });
}

const listing = await request("/products");
assert.equal(listing.status, 200);
// The status is 200, because Next.js has already started streaming when the lookup fails.
assert.match(await (await request("/products/does-not-exist")).text(), /noindex/);

const guarded = await request("/admin/products");
assert.equal(guarded.status, 307);
assert.equal(new URL(guarded.headers.get("location")!, site).href, `${site.origin}/admin/login`);

const login = await submit("/admin/login", { email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
assert.equal(login.status, 303, "login failed");
cookie = login.headers.get("set-cookie")!.split(";")[0];

const image = await sharp({ create: { width: 40, height: 30, channels: 3, background: "tomato" } })
  .png()
  .toBuffer();
const upload = new FormData();
upload.set("photo", new File([new Uint8Array(image)], "photo.png", { type: "image/png" }));
const uploaded = await request("/api/admin/photos", { method: "POST", body: upload });
assert.equal(uploaded.status, 200, `upload failed: ${await uploaded.clone().text()}`);
const photo = await uploaded.json();
const served = await request(`/photos/${photo.key}`);
assert.equal(served.headers.get("content-type"), "image/webp");
assert.equal((await sharp(await served.arrayBuffer()).metadata()).width, 40);

const name = `Smoke test ${Date.now()}`;
const created = await submit("/admin/products/new", {
  name,
  description: "Added by the smoke test.",
  specs: "Stoneware",
  category: "mug",
  price: "12.50",
  stock: "3",
  photos: JSON.stringify([{ ...photo, alt: "Test photo" }]),
  status: "published",
});
assert.equal(created.status, 303, "adding a product failed");
// The listing was cached above, so this also proves that edits clear the cache.
assert.ok((await (await request("/products")).text()).includes(name), "the shop is out of date");

console.log(`Smoke test passed on ${site.origin}`);
