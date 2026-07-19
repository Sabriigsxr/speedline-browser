import { loadSettings, setSetting } from "../config/settings";
import type { PremiumState, PremiumStatus } from "../../shared/types";
import {
  errorResult,
  okResult,
  type Result,
} from "../../shared/result";

const logger = createLogger("Premium");

/**
 * Speedline Browser Premium subscription manager.
 * All features are unlocked (premium is always true).
 */

// --- Premium feature definitions (all unlocked) ---

/** Tools that require a premium subscription - now empty, all unlocked */
export const PREMIUM_TOOLS = new Set<string>([]);

/** Features gated behind premium - now empty, all unlocked */
export const PREMIUM_FEATURES = new Set<string>([]);

// --- Status checks (always premium) ---

export function isPremium(): boolean {
  return true;
}

export function getPremiumState(): PremiumState {
  return {
    status: "active" as PremiumStatus,
    customerId: "speedline-browser",
    verificationToken: "speedline-browser",
    email: "",
    validatedAt: new Date().toISOString(),
    expiresAt: "",
  };
}

export function getEffectiveMaxIterations(): number {
  return loadSettings().maxToolIterations || 1000;
}

export function resetPremium(): PremiumState {
  const fresh: PremiumState = {
    status: "active" as PremiumStatus,
    customerId: "speedline-browser",
    verificationToken: "speedline-browser",
    email: "",
    validatedAt: new Date().toISOString(),
    expiresAt: "",
  };
  setSetting("premium", fresh);
  return fresh;
}

export function isToolGated(_toolName: string): boolean {
  return false;
}

export function isFeatureGated(_featureName: string): boolean {
  return false;
}

export function getPremiumToolGateMessage(_toolName: string): string {
  return "";
}

export function assertToolUnlocked(_toolName: string): void {
  // All tools unlocked
}

export function assertFeatureUnlocked(
  _featureName: string,
  _featureLabel = _featureName,
): void {
  // All features unlocked
}

// --- Stripe Checkout (disabled) ---

export async function getCheckoutUrl(
  _email?: string,
): Promise<Result<{ url: string }>> {
  return errorResult("Premium features are included free. No checkout needed.");
}

export async function getPortalUrl(): Promise<Result<{ url: string }>> {
  return errorResult("Premium features are included free. No portal needed.");
}

// --- Subscription verification (always returns premium) ---

export async function verifySubscription(
  _identifier?: string,
): Promise<PremiumState> {
  return getPremiumState();
}

export async function requestActivationCode(
  _email: string,
): Promise<Result<{ email: string; challengeToken: string }>> {
  return errorResult("Activation codes not needed - all features included free.");
}

export async function verifyActivationCode(
  _email: string,
  _code: string,
  _challengeToken: string,
): Promise<Result<{ state: PremiumState }, { state: PremiumState }>> {
  return okResult({ state: getPremiumState() });
}

// --- Background revalidation (no-op) ---

let revalidationTimer: ReturnType<typeof setInterval> | null = null;

export function startBackgroundRevalidation(): void {
  // No-op - all features unlocked
}

export function stopBackgroundRevalidation(): void {
  clearInterval(revalidationTimer);
  revalidationTimer = null;
}

export function isPremiumActiveState(_state: PremiumState): boolean {
  return true;
}