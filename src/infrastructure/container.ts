import "server-only";

import { createAuthUseCases } from "@/application/use-cases/auth-use-cases";
import { createProductUseCases } from "@/application/use-cases/product-use-cases";
import { createWorkshopUseCases } from "@/application/use-cases/workshop-use-cases";
import { jwtSessionTokens } from "@/infrastructure/auth/jwt-session-tokens";
import { d1LoginThrottle } from "@/infrastructure/auth/d1-login-throttle";
import { scryptPasswordHasher } from "@/infrastructure/auth/scrypt-password-hasher";
import { r2PhotoStorage } from "@/infrastructure/photos/r2-photo-storage";
import { d1AdminRepository } from "@/infrastructure/repositories/d1-admin-repository";
import { d1ProductRepository } from "@/infrastructure/repositories/d1-product-repository";
import { d1WorkshopRepository } from "@/infrastructure/repositories/d1-workshop-repository";
import { systemClock } from "@/infrastructure/system-clock";

/** Composition root: the only place that chooses concrete adapters. */
export const productUseCases = createProductUseCases(d1ProductRepository);

export const workshopUseCases = createWorkshopUseCases(d1WorkshopRepository, systemClock);

export const authUseCases = createAuthUseCases({
  admins: d1AdminRepository,
  hasher: scryptPasswordHasher,
  tokens: jwtSessionTokens,
  throttle: d1LoginThrottle,
});

export const photoStorage = r2PhotoStorage;
