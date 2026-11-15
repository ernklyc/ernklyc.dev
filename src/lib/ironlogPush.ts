// Pure helpers for the Ironlog push endpoint (no I/O, unit-tested in
// tests/ironlog-push.test.ts). The route does the Firebase calls.

export type PushKind = "message" | "invite" | "closed";

export type PushRequest = {
  kind: PushKind;
  communityId: string;
  /** Message/invite/closed text, already localized by the app. */
  body: string;
  /** Invite title (the community name is used for message/closed). */
  title?: string;
  /** Display name of the sender, prefixed to a message body. */
  authorName?: string;
  /** invite: the person invited. message: restrict to this one member. */
  targetUid?: string;
};

export const MAX_BODY = 160;
export const MAX_NAME = 48;
export const MAX_TITLE = 80;

const ID_RE = /^[A-Za-z0-9_-]{1,128}$/;

export function clamp(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  const trimmed = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return Array.from(trimmed).slice(0, max).join("");
}

/** Validates the untrusted JSON body. Returns null when malformed. */
export function parsePushRequest(raw: unknown): PushRequest | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const kind = r.kind;
  if (kind !== "message" && kind !== "invite" && kind !== "closed") return null;
  if (typeof r.communityId !== "string" || !ID_RE.test(r.communityId)) return null;
  const body = clamp(r.body, MAX_BODY);
  if (!body) return null;
  let targetUid: string | undefined;
  if (r.targetUid !== undefined) {
    if (typeof r.targetUid !== "string" || !ID_RE.test(r.targetUid)) return null;
    targetUid = r.targetUid;
  }
  if (kind === "invite" && !targetUid) return null;
  return {
    kind,
    communityId: r.communityId,
    body,
    title: clamp(r.title, MAX_TITLE) || undefined,
    authorName: clamp(r.authorName, MAX_NAME) || undefined,
    targetUid,
  };
}

export type MemberMute = { muted?: boolean; mutedUntilMs?: number | null };

export function isMutedNow(m: MemberMute | undefined, nowMs: number): boolean {
  if (!m) return false;
  if (m.muted) return true;
  return typeof m.mutedUntilMs === "number" && m.mutedUntilMs > nowMs;
}

/** Everyone in the community except the sender and anyone who muted it. */
export function recipientUids(
  memberUids: string[],
  senderUid: string,
  mutes: Record<string, MemberMute | undefined>,
  nowMs: number,
  onlyUid?: string,
): string[] {
  const out: string[] = [];
  for (const uid of new Set(memberUids)) {
    if (uid === senderUid) continue;
    if (onlyUid && uid !== onlyUid) continue;
    if (isMutedNow(mutes[uid], nowMs)) continue;
    out.push(uid);
  }
  return out;
}

export type FcmContent = {
  title: string;
  body: string;
  data: Record<string, string>;
  /** Groups notifications of one community on the device. */
  collapseKey?: string;
};

export function buildContent(req: PushRequest, communityName: string): FcmContent {
  if (req.kind === "message") {
    const body = req.authorName ? `${req.authorName}: ${req.body}` : req.body;
    return {
      title: clamp(communityName, MAX_TITLE) || "Ironlog",
      body: clamp(body, MAX_BODY + MAX_NAME + 2),
      data: { type: "community", communityId: req.communityId },
      collapseKey: `community_${req.communityId}`,
    };
  }
  if (req.kind === "invite") {
    return {
      title: req.title ?? (clamp(communityName, MAX_TITLE) || "Ironlog"),
      body: req.body,
      data: { type: "community_invite", communityId: req.communityId },
    };
  }
  return {
    title: clamp(communityName, MAX_TITLE) || "Ironlog",
    body: req.body,
    data: { type: "community_closed" },
  };
}

/** Per-user sliding window. Best-effort only: serverless instances do not
 *  share memory, so this just blunts a runaway client loop. */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (key: string, nowMs: number): boolean => {
    const recent = (hits.get(key) ?? []).filter((t) => nowMs - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(nowMs);
    hits.set(key, recent);
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.every((t) => nowMs - t >= windowMs)) hits.delete(k);
    }
    return true;
  };
}
