import { describe, expect, it } from "vitest";
import {
  buildContent,
  clamp,
  createRateLimiter,
  parsePushRequest,
  recipientUids,
} from "@/lib/ironlogPush";

describe("parsePushRequest", () => {
  const ok = { kind: "message", communityId: "c1", body: "hi", authorName: "Ali" };

  it("accepts a valid message", () => {
    expect(parsePushRequest(ok)).toMatchObject({ kind: "message", communityId: "c1", body: "hi" });
  });
  it("rejects unknown kinds, bad ids and empty bodies", () => {
    expect(parsePushRequest({ ...ok, kind: "all" })).toBeNull();
    expect(parsePushRequest({ ...ok, communityId: "a/b" })).toBeNull();
    expect(parsePushRequest({ ...ok, communityId: 5 })).toBeNull();
    expect(parsePushRequest({ ...ok, body: "   " })).toBeNull();
    expect(parsePushRequest(null)).toBeNull();
    expect(parsePushRequest("x")).toBeNull();
  });
  it("requires a target for invites and validates it", () => {
    expect(parsePushRequest({ ...ok, kind: "invite" })).toBeNull();
    expect(parsePushRequest({ ...ok, kind: "invite", targetUid: "../x" })).toBeNull();
    expect(parsePushRequest({ ...ok, kind: "invite", targetUid: "u2" })?.targetUid).toBe("u2");
  });
  it("clamps long text and strips control characters", () => {
    const r = parsePushRequest({ ...ok, body: "a".repeat(500) + "\n", authorName: "b".repeat(200) });
    expect(Array.from(r!.body).length).toBe(160);
    expect(Array.from(r!.authorName!).length).toBe(48);
    expect(clamp("x\u0000y\nz", 10)).toBe("x y z");
  });
});

describe("recipientUids", () => {
  const now = 1_000_000;
  it("drops the sender, duplicates and muted members", () => {
    const out = recipientUids(
      ["a", "b", "b", "c", "d"],
      "a",
      { c: { muted: true }, d: { mutedUntilMs: now + 1 } },
      now,
    );
    expect(out).toEqual(["b"]);
  });
  it("lets an expired timed mute through", () => {
    expect(recipientUids(["a", "b"], "a", { b: { mutedUntilMs: now - 1 } }, now)).toEqual(["b"]);
  });
  it("restricts to one member and never the sender", () => {
    expect(recipientUids(["a", "b", "c"], "a", {}, now, "c")).toEqual(["c"]);
    expect(recipientUids(["a", "b"], "a", {}, now, "a")).toEqual([]);
    expect(recipientUids(["a", "b"], "a", {}, now, "zzz")).toEqual([]);
  });
});

describe("buildContent", () => {
  it("prefixes the author on messages and groups by community", () => {
    const c = buildContent({ kind: "message", communityId: "c1", body: "yo", authorName: "Ali" }, "Demir Kafa");
    expect(c.title).toBe("Demir Kafa");
    expect(c.body).toBe("Ali: yo");
    expect(c.data).toEqual({ type: "community", communityId: "c1" });
    expect(c.collapseKey).toBe("community_c1");
  });
  it("routes invites to the community and closes nowhere", () => {
    expect(buildContent({ kind: "invite", communityId: "c1", body: "b", targetUid: "u" }, "N").data.type).toBe("community_invite");
    expect(buildContent({ kind: "closed", communityId: "c1", body: "b" }, "N").data).toEqual({ type: "community_closed" });
  });
});

describe("createRateLimiter", () => {
  it("blocks after the limit and recovers after the window", () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow("u", 0)).toBe(true);
    expect(allow("u", 10)).toBe(true);
    expect(allow("u", 20)).toBe(false);
    expect(allow("other", 20)).toBe(true);
    expect(allow("u", 1500)).toBe(true);
  });
});
