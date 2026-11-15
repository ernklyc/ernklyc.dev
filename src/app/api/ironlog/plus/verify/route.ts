import { NextResponse } from "next/server";
import { ironlogAuth, ironlogDb } from "@/lib/ironlogAdmin";
import { createRateLimiter } from "@/lib/ironlogPush";
import {
  evaluateApple,
  evaluateGoogle,
  linkDocId,
  parseVerifyRequest,
  type Entitlement,
} from "@/lib/ironlogPlus";
import { fetchAppleSubscription, fetchGoogleSubscription } from "@/lib/ironlogStores";

export const runtime = "nodejs";

const allow = createRateLimiter(20, 60_000);
const NO_STORE = { "Cache-Control": "private, no-store" };
const reply = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: NO_STORE });

/**
 * The app sends what the store gave it after a purchase/restore; this route
 * asks Apple/Google directly (never trusting the client's word), then writes
 * `entitlements/{uid}`, which only this server can write (see firestore.rules).
 */
export async function POST(request: Request) {
  const token = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return reply(401, { error: "unauthorized" });
  let uid: string;
  try {
    uid = (await ironlogAuth().verifyIdToken(token)).uid;
  } catch {
    return reply(401, { error: "unauthorized" });
  }
  if (!allow(uid, Date.now())) return reply(429, { error: "rate_limited" });

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return reply(400, { error: "bad_request" });
  }
  const req = parseVerifyRequest(raw);
  if (!req) return reply(400, { error: "bad_request" });

  try {
    const now = Date.now();
    let ent: Entitlement | null;
    if (req.store === "apple") {
      ent = evaluateApple(await fetchAppleSubscription(req.transactionId), now);
    } else {
      ent = evaluateGoogle(await fetchGoogleSubscription(req.purchaseToken), req.purchaseToken, now);
    }
    if (!ent) return reply(404, { error: "purchase_not_found" });

    // One subscription belongs to one account: refuse to attach it to a second uid.
    const db = ironlogDb();
    const linkRef = db.collection("entitlementLinks").doc(linkDocId(ent.store, ent.subscriptionKey));
    const owner = await db.runTransaction(async (tx) => {
      const snap = await tx.get(linkRef);
      const existing = snap.exists ? (snap.data()?.uid as string | undefined) : undefined;
      if (existing && existing !== uid) return existing;
      tx.set(linkRef, { uid, store: ent!.store, linkedAt: new Date() }, { merge: true });
      return uid;
    });
    if (owner !== uid) return reply(409, { error: "subscription_belongs_to_another_account" });

    await db.collection("entitlements").doc(uid).set({
      active: ent.active,
      store: ent.store,
      productId: ent.productId,
      expiresAtMs: ent.expiresAtMs,
      verifiedAtMs: now,
    });
    return reply(200, { active: ent.active, expiresAtMs: ent.expiresAtMs, productId: ent.productId });
  } catch (error) {
    console.error("ironlog plus verify failed", error instanceof Error ? error.message : error);
    const msg = error instanceof Error ? error.message : "";
    if (msg.endsWith("_not_configured")) return reply(503, { error: "not_configured" });
    return reply(502, { error: "verify_failed" });
  }
}
