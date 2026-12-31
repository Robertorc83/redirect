CREATE TABLE `admins` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`password_hash` text NOT NULL,
	`session_version` integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admins_email_unique` ON `admins` (`email`);--> statement-breakpoint
CREATE TABLE `login_attempts` (
	`email` text PRIMARY KEY NOT NULL,
	`attempts` integer NOT NULL,
	`window_started_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`description` text NOT NULL,
	`price_cents` integer NOT NULL,
	`photos` text NOT NULL,
	`status` text NOT NULL,
	`created_at` integer NOT NULL,
	`name` text NOT NULL,
	`specs` text NOT NULL,
	`category` text NOT NULL,
	`stock` integer NOT NULL,
	`featured` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `products_slug_unique` ON `products` (`slug`);--> statement-breakpoint
CREATE TABLE `workshops` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`description` text NOT NULL,
	`price_cents` integer NOT NULL,
	`photos` text NOT NULL,
	`status` text NOT NULL,
	`created_at` integer NOT NULL,
	`title` text NOT NULL,
	`level` text NOT NULL,
	`starts_at` integer NOT NULL,
	`duration_minutes` integer NOT NULL,
	`capacity` integer NOT NULL,
	`seats_taken` integer NOT NULL,
	`location` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `workshops_slug_unique` ON `workshops` (`slug`);--> statement-breakpoint
CREATE INDEX `workshops_starts_at_index` ON `workshops` (`starts_at`);