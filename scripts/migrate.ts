import { d1, target } from "./d1";

d1(["migrations", "apply"], "--dir", "drizzle");
console.log(`Migrations applied to ${target}.`);
