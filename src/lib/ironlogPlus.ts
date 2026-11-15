// Ironlog Plus: pure helpers for verifying store subscriptions (no I/O here,
// unit-tested in tests/ironlog-plus.test.ts). The route does the HTTP calls.

export const PLUS_PRODUCT_IDS = ["ironlog_plus_monthly", "ironlog_plus_yearly"] as const;
export const APPLE_BUNDLE_ID = "com.erenkalayci.fitnessTracking";
export const ANDROID_PACKAGE = "com.erenkalayci.fitness_tracking";

const TOKEN_RE = /^[A-Za-z0-9._~+/=-]{10,4096}$/;

export type VerifyRequest =
  | { store: "apple"; productId: string; transactionId: string }
  | { store: "google"; productId: string; purchaseToken: string };

export function parseVerifyRequest(raw: unknown): VerifyRequest | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.productId !== "string" || !(PLUS_PRODUCT_IDS as readonly string[]).includes(r.productId)) return null;
  if (r.store === "apple") {
    if (typeof r.transactionId !== "string" || !/^\d{1,30}$/.test(r.transactionId)) return null;
    return { store: "apple", productId: r.productId, transactionId: r.transactionId };
  }
  if (r.store === "google") {
    if (typeof r.purchaseToken !== "string" || !TOKEN_RE.test(r.purchaseToken)) return null;
    return { store: "google", productId: r.productId, purchaseToken: r.purchaseToken };
  }
  return null;
}

export type Entitlement = {
  active: boolean;
  store: "apple" | "google";
  productId: string;
  /** ms since epoch; 0 when unknown. */
  expiresAtMs: number;
  /** Stable id of the subscription across renewals (anti-sharing key). */
  subscriptionKey: string;
};

export function isPlusProduct(id: unknown): id is (typeof PLUS_PRODUCT_IDS)[number] {
  return typeof id === "string" && (PLUS_PRODUCT_IDS as readonly string[]).includes(id);
}

/** Decodes the payload of a JWS without verifying it. Only used on data we
 *  fetched ourselves, over TLS, straight from Apple's API with our key. */
export function decodeJwsPayload(jws: string): Record<string, unknown> | null {
  const parts = jws.split(".");
  if (parts.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

// Apple status: 1 active, 2 expired, 3 billing retry, 4 grace period, 5 revoked.
const APPLE_ACTIVE = new Set([1, 4]);

/** `statuses` is the response of GET /inApps/v1/subscriptions/{transactionId}. */
export function evaluateApple(statuses: unknown, nowMs: number): Entitlement | null {
  const groups = (statuses as { data?: unknown[] } | null)?.data;
  if (!Array.isArray(groups)) return null;
  let best: Entitlement | null = null;
  for (const g of groups) {
    const last = (g as { lastTransactions?: unknown[] }).lastTransactions;
    if (!Array.isArray(last)) continue;
    for (const t of last) {
      const tx = t as { status?: number; signedTransactionInfo?: string; originalTransactionId?: string };
      if (typeof tx.signedTransactionInfo !== "string") continue;
      const info = decodeJwsPayload(tx.signedTransactionInfo);
      if (!info) continue;
      if (info.bundleId !== APPLE_BUNDLE_ID || !isPlusProduct(info.productId)) continue;
      const expiresAtMs = typeof info.expiresDate === "number" ? info.expiresDate : 0;
      const active = APPLE_ACTIVE.has(Number(tx.status)) && (expiresAtMs === 0 || expiresAtMs > nowMs - GRACE_MS);
      const ent: Entitlement = {
        active,
        store: "apple",
        productId: info.productId,
        expiresAtMs,
        subscriptionKey: String(info.originalTransactionId ?? tx.originalTransactionId ?? ""),
      };
      if (!ent.subscriptionKey) continue;
      if (!best || (ent.active && !best.active) || (ent.active === best.active && ent.expiresAtMs > best.expiresAtMs)) best = ent;
    }
  }
  return best;
}

// A short slack so a renewal that is a few minutes late does not flicker.
const GRACE_MS = 60 * 60 * 1000;

const GOOGLE_ACTIVE = new Set(["SUBSCRIPTION_STATE_ACTIVE", "SUBSCRIPTION_STATE_IN_GRACE_PERIOD"]);

/** `sub` is the response of purchases.subscriptionsv2.get. */
export function evaluateGoogle(sub: unknown, purchaseToken: string, nowMs: number): Entitlement | null {
  const s = sub as {
    subscriptionState?: string;
    lineItems?: { productId?: string; expiryTime?: string }[];
    linkedPurchaseToken?: string;
  } | null;
  if (!s || !Array.isArray(s.lineItems)) return null;
  const item = s.lineItems.find((l) => isPlusProduct(l.productId));
  if (!item || !isPlusProduct(item.productId)) return null;
  const expiresAtMs = item.expiryTime ? Date.parse(item.expiryTime) || 0 : 0;
  const state = s.subscriptionState ?? "";
  // A cancelled subscription stays valid until the period it already paid for ends.
  const paidUntilNow = state === "SUBSCRIPTION_STATE_CANCELED" && expiresAtMs > nowMs;
  const active = GOOGLE_ACTIVE.has(state) || paidUntilNow;
  return {
    active,
    store: "google",
    productId: item.productId,
    expiresAtMs,
    // The first token of a renewal chain is the stable key.
    subscriptionKey: s.linkedPurchaseToken || purchaseToken,
  };
}

/** Firestore doc id for the anti-sharing link of a subscription. */
export function linkDocId(store: string, key: string): string {
  return `${store}_${Buffer.from(key).toString("base64url").slice(0, 120)}`;
}

/** True when the caller may use Plus-gated server features. */
export function entitlementActive(data: { active?: boolean; expiresAtMs?: number } | undefined, nowMs: number): boolean {
  if (!data || data.active !== true) return false;
  const exp = typeof data.expiresAtMs === "number" ? data.expiresAtMs : 0;
  return exp === 0 || exp > nowMs - GRACE_MS;
}
