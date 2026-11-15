import { describe, expect, it } from "vitest";
import {
  APPLE_BUNDLE_ID,
  decodeJwsPayload,
  entitlementActive,
  evaluateApple,
  evaluateGoogle,
  linkDocId,
  parseVerifyRequest,
} from "@/lib/ironlogPlus";

const jws = (payload: object) =>
  `e30.${Buffer.from(JSON.stringify(payload)).toString("base64url")}.sig`;

const NOW = 1_800_000_000_000;

function appleResponse(status: number, info: Record<string, unknown>) {
  return {
    data: [
      {
        lastTransactions: [
          {
            status,
            originalTransactionId: "1000000123",
            signedTransactionInfo: jws({
              bundleId: APPLE_BUNDLE_ID,
              productId: "ironlog_plus_monthly",
              originalTransactionId: "1000000123",
              expiresDate: NOW + 86_400_000,
              ...info,
            }),
          },
        ],
      },
    ],
  };
}

describe("parseVerifyRequest", () => {
  it("accepts apple and google requests for Plus products only", () => {
    expect(parseVerifyRequest({ store: "apple", productId: "ironlog_plus_yearly", transactionId: "2000" })).toMatchObject({ store: "apple" });
    expect(parseVerifyRequest({ store: "google", productId: "ironlog_plus_monthly", purchaseToken: "abcdefghij.token" })).toMatchObject({ store: "google" });
  });
  it("rejects unknown products, stores and malformed ids", () => {
    expect(parseVerifyRequest({ store: "apple", productId: "ironlog_tip_small", transactionId: "1" })).toBeNull();
    expect(parseVerifyRequest({ store: "steam", productId: "ironlog_plus_monthly", transactionId: "1" })).toBeNull();
    expect(parseVerifyRequest({ store: "apple", productId: "ironlog_plus_monthly", transactionId: "../1" })).toBeNull();
    expect(parseVerifyRequest({ store: "google", productId: "ironlog_plus_monthly", purchaseToken: "x" })).toBeNull();
    expect(parseVerifyRequest(null)).toBeNull();
  });
});

describe("evaluateApple", () => {
  it("active and grace-period statuses entitle; expired/revoked/retry do not", () => {
    expect(evaluateApple(appleResponse(1, {}), NOW)?.active).toBe(true);
    expect(evaluateApple(appleResponse(4, {}), NOW)?.active).toBe(true);
    for (const st of [2, 3, 5]) expect(evaluateApple(appleResponse(st, {}), NOW)?.active).toBe(false);
  });
  it("an already-passed expiry is inactive even with an active status", () => {
    expect(evaluateApple(appleResponse(1, { expiresDate: NOW - 2 * 3_600_000 }), NOW)?.active).toBe(false);
  });
  it("ignores another app's bundle and non-Plus products", () => {
    expect(evaluateApple(appleResponse(1, { bundleId: "com.other.app" }), NOW)).toBeNull();
    expect(evaluateApple(appleResponse(1, { productId: "ironlog_tip_small" }), NOW)).toBeNull();
  });
  it("uses the original transaction id as the stable key and tolerates garbage", () => {
    expect(evaluateApple(appleResponse(1, {}), NOW)?.subscriptionKey).toBe("1000000123");
    expect(evaluateApple(null, NOW)).toBeNull();
    expect(evaluateApple({ data: [{ lastTransactions: [{ status: 1, signedTransactionInfo: "nope" }] }] }, NOW)).toBeNull();
  });
});

describe("evaluateGoogle", () => {
  const sub = (state: string, expiry: number, extra: object = {}) => ({
    subscriptionState: state,
    lineItems: [{ productId: "ironlog_plus_yearly", expiryTime: new Date(expiry).toISOString() }],
    ...extra,
  });
  it("active and grace period entitle", () => {
    expect(evaluateGoogle(sub("SUBSCRIPTION_STATE_ACTIVE", NOW + 1000), "tok", NOW)?.active).toBe(true);
    expect(evaluateGoogle(sub("SUBSCRIPTION_STATE_IN_GRACE_PERIOD", NOW + 1000), "tok", NOW)?.active).toBe(true);
  });
  it("cancelled stays valid until the paid period ends", () => {
    expect(evaluateGoogle(sub("SUBSCRIPTION_STATE_CANCELED", NOW + 1000), "tok", NOW)?.active).toBe(true);
    expect(evaluateGoogle(sub("SUBSCRIPTION_STATE_CANCELED", NOW - 1000), "tok", NOW)?.active).toBe(false);
  });
  it("on hold, paused and expired do not entitle", () => {
    for (const st of ["SUBSCRIPTION_STATE_ON_HOLD", "SUBSCRIPTION_STATE_PAUSED", "SUBSCRIPTION_STATE_EXPIRED"]) {
      expect(evaluateGoogle(sub(st, NOW + 1000), "tok", NOW)?.active).toBe(false);
    }
  });
  it("keys on the linked token of a renewal chain and ignores foreign products", () => {
    expect(evaluateGoogle(sub("SUBSCRIPTION_STATE_ACTIVE", NOW + 1, { linkedPurchaseToken: "first" }), "tok", NOW)?.subscriptionKey).toBe("first");
    expect(evaluateGoogle({ subscriptionState: "SUBSCRIPTION_STATE_ACTIVE", lineItems: [{ productId: "other" }] }, "tok", NOW)).toBeNull();
    expect(evaluateGoogle(undefined, "tok", NOW)).toBeNull();
  });
});

describe("misc", () => {
  it("entitlementActive honours the flag and expiry", () => {
    expect(entitlementActive(undefined, NOW)).toBe(false);
    expect(entitlementActive({ active: false, expiresAtMs: NOW + 1 }, NOW)).toBe(false);
    expect(entitlementActive({ active: true, expiresAtMs: NOW + 1 }, NOW)).toBe(true);
    expect(entitlementActive({ active: true, expiresAtMs: NOW - 10 * 3_600_000 }, NOW)).toBe(false);
  });
  it("decodeJwsPayload and linkDocId are safe", () => {
    expect(decodeJwsPayload("a.b")).toBeNull();
    expect(decodeJwsPayload(jws({ a: 1 }))).toEqual({ a: 1 });
    expect(linkDocId("apple", "a/b+c")).toMatch(/^apple_[A-Za-z0-9_-]+$/);
  });
});
