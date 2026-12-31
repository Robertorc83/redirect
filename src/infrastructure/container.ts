import "server-only";

import { createAuthUseCases } from "@/application/use-cases/auth-use-cases";
import { createProductUseCases } from "@/application/use-cases/product-use-cases";
import { createWorkshopUseCases } from "@/application/use-cases/workshop-use-cases";
import { jwtSessionTokens } from "@/infrastructure/auth/jwt-session-tokens";
import { sqliteLoginThrottle } from "@/infrastructure/auth/sqlite-login-throttle";
import { scryptPasswordHasher } from "@/infrastructure/auth/scrypt-password-hasher";
import { onCloudflare } from "@/infrastructure/cloudflare";
import { diskPhotoFiles } from "@/infrastructure/photos/disk-photo-files";
import { createPhotoStorage } from "@/infrastructure/photos/photo-storage";
import { r2PhotoFiles } from "@/infrastructure/photos/r2-photo-files";
import { sqliteAdminRepository } from "@/infrastructure/repositories/sqlite-admin-repository";
import { sqliteProductRepository } from "@/infrastructure/repositories/sqlite-product-repository";
import { sqliteWorkshopRepository } from "@/infrastructure/repositories/sqlite-workshop-repository";
import { systemClock } from "@/infrastructure/system-clock";

/** Composition root: the only place that chooses concrete adapters. */
export const productUseCases = createProductUseCases(sqliteProductRepository);

export const workshopUseCases = createWorkshopUseCases(sqliteWorkshopRepository, systemClock);

export const authUseCases = createAuthUseCases({
  admins: sqliteAdminRepository,
  hasher: scryptPasswordHasher,
  tokens: jwtSessionTokens,
  throttle: sqliteLoginThrottle,
});

export const photoStorage = createPhotoStorage(onCloudflare() ? r2PhotoFiles : diskPhotoFiles);
