import { NextResponse } from "next/server";
import { ironlogAuth, ironlogDb, ironlogMessaging } from "@/lib/ironlogAdmin";
import { entitlementActive } from "@/lib/ironlogPlus";
import {
  buildContent,
  createRateLimiter,
  parsePushRequest,
  recipientUids,
  type MemberMute,
} from "@/lib/ironlogPush";

export const runtime = "nodejs";

const allow = createRateLimiter(40, 60_000);
const NO_STORE = { "Cache-Control": "private, no-store" };
const MAX_RECIPIENTS = 500;

function reply(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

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
  const req = parsePushRequest(raw);
  if (!req) return reply(400, { error: "bad_request" });

  try {
    const db = ironlogDb();
    // Once Plus is enforced, only subscribers can trigger community pushes.
    if (process.env.IRONLOG_PLUS_ENFORCED === "true") {
      const ent = await db.collection("entitlements").doc(uid).get();
      if (!entitlementActive(ent.data() as { active?: boolean; expiresAtMs?: number } | undefined, Date.now())) {
        return reply(402, { error: "plus_required" });
      }
    }
    const commRef = db.collection("communities").doc(req.communityId);
    const comm = await commRef.get();
    if (!comm.exists) return reply(404, { error: "not_found" });
    const data = comm.data() ?? {};
    const memberUids: string[] = Array.isArray(data.memberUids) ? data.memberUids : [];
    if (!memberUids.includes(uid)) return reply(403, { error: "forbidden" });

    let targets: string[];
    if (req.kind === "invite") {
      // The invite document the app just wrote is the proof it is real.
      const inv = await db.doc(`userInvites/${req.targetUid}/items/${req.communityId}`).get();
      if (!inv.exists || inv.data()?.fromUid !== uid) return reply(403, { error: "forbidden" });
      targets = [req.targetUid!];
    } else {
      if (req.kind === "closed" && data.ownerUid !== uid) return reply(403, { error: "forbidden" });
      const muteDocs = await db
        .collection(`communities/${req.communityId}/members`)
        .select("muted", "mutedUntil")
        .get();
      const mutes: Record<string, MemberMute> = {};
      for (const d of muteDocs.docs) {
        const until = d.get("mutedUntil");
        mutes[d.id] = {
          muted: d.get("muted") === true,
          mutedUntilMs: typeof until?.toMillis === "function" ? until.toMillis() : null,
        };
      }
      targets = recipientUids(memberUids, uid, mutes, Date.now(), req.kind === "message" ? req.targetUid : undefined);
    }
    targets = targets.slice(0, MAX_RECIPIENTS);
    if (targets.length === 0) return reply(200, { sent: 0 });

    const tokenSnaps = await Promise.all(
      targets.map((t) => db.collection(`users/${t}/pushTokens`).get()),
    );
    const tokens: { token: string; ref: FirebaseFirestore.DocumentReference }[] = [];
    for (const snap of tokenSnaps) for (const d of snap.docs) tokens.push({ token: d.id, ref: d.ref });
    if (tokens.length === 0) return reply(200, { sent: 0 });

    const content = buildContent(req, String(data.name ?? ""));
    const stale: FirebaseFirestore.DocumentReference[] = [];
    let sent = 0;
    for (let i = 0; i < tokens.length; i += 500) {
      const chunk = tokens.slice(i, i + 500);
      const res = await ironlogMessaging().sendEachForMulticast({
        tokens: chunk.map((c) => c.token),
        notification: { title: content.title, body: content.body },
        data: content.data,
        android: {
          priority: "high",
          collapseKey: content.collapseKey,
          notification: { channelId: "community", tag: content.collapseKey },
        },
        apns: {
          headers: content.collapseKey ? { "apns-collapse-id": content.collapseKey } : {},
          payload: { aps: { sound: "default", threadId: content.collapseKey } },
        },
      });
      sent += res.successCount;
      res.responses.forEach((r, idx) => {
        const code = r.error?.code;
        if (
          code === "messaging/registration-token-not-registered" ||
          code === "messaging/invalid-registration-token"
        ) {
          stale.push(chunk[idx].ref);
        }
      });
    }
    await Promise.all(stale.map((ref) => ref.delete().catch(() => undefined)));
    return reply(200, { sent });
  } catch (error) {
    console.error("ironlog push failed", error);
    return reply(502, { error: "push_failed" });
  }
}
