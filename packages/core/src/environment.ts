/**
 * Environment aliases, normalized exactly as the backend does (`toAliasSlug` + the `studio`
 * synonym), so the value the SDK reasons about is the one the backend resolves.
 *
 * The set of environments is data, not an enum: projects may define their own (e.g. `staging`).
 */
import { toAliasSlug } from "@gamebeast/sdk-contract/core";

export const PRODUCTION_ENVIRONMENT = "production";
export const DEVELOPMENT_ENVIRONMENT = "development";

const ALIAS_SYNONYMS: Record<string, string> = {
  studio: DEVELOPMENT_ENVIRONMENT,
};

/** The backend's own alias slugging, from the SDK contract (no Zod: safe for the browser bundle). */
export { toAliasSlug };

/** Normalize a developer-supplied environment. Returns `undefined` for input that slugs to `""`. */
export function normalizeEnvironment(input: string): string | undefined {
  const slug = toAliasSlug(input);
  if (slug === "") return undefined;
  return ALIAS_SYNONYMS[slug] ?? slug;
}

/**
 * The `isstudio` boolean v1 routes (marker ingestion, cohort membership) read before sdk-contract
 * 1.4.0: `false` is production, `true` is development, and no other environment can be named. The
 * SDK sends it beside the `environment` alias, which wins on a current backend.
 */
export type LegacyEnvironmentMapping =
  { supported: true; isStudio: boolean } | { supported: false; isStudio: true };

export function toLegacyEnvironment(alias: string): LegacyEnvironmentMapping {
  if (alias === PRODUCTION_ENVIRONMENT) return { supported: true, isStudio: false };
  if (alias === DEVELOPMENT_ENVIRONMENT) return { supported: true, isStudio: true };
  return { supported: false, isStudio: true };
}
