import "server-only";

import { createAuthUseCases } from "@/application/use-cases/auth-use-cases";
import { createProductUseCases } from "@/application/use-cases/product-use-cases";
import { createWorkshopUseCases } from "@/application/use-cases/workshop-use-cases";
import { jwtSessionTokens } from "@/infrastructure/auth/jwt-session-tokens";
import { postgresLoginThrottle } from "@/infrastructure/auth/postgres-login-throttle";
import { scryptPasswordHasher } from "@/infrastructure/auth/scrypt-password-hasher";
import { diskPhotoStorage } from "@/infrastructure/photos/disk-photo-storage";
import { postgresAdminRepository } from "@/infrastructure/repositories/postgres-admin-repository";
import { postgresProductRepository } from "@/infrastructure/repositories/postgres-product-repository";
import { postgresWorkshopRepository } from "@/infrastructure/repositories/postgres-workshop-repository";
import { systemClock } from "@/infrastructure/system-clock";

/** Composition root: the only place that chooses concrete adapters. */
export const productUseCases = createProductUseCases(postgresProductRepository);

export const workshopUseCases = createWorkshopUseCases(postgresWorkshopRepository, systemClock);

export const authUseCases = createAuthUseCases({
  admins: postgresAdminRepository,
  hasher: scryptPasswordHasher,
  tokens: jwtSessionTokens,
  throttle: postgresLoginThrottle,
});

export const photoStorage = diskPhotoStorage;
