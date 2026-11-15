import "server-only";
import { importPKCS8, SignJWT } from "jose";
import { GoogleAuth } from "google-auth-library";
import { ANDROID_PACKAGE, APPLE_BUNDLE_ID } from "@/lib/ironlogPlus";

// ---- Apple App Store Server API ------------------------------------------
// Env: APPLE_IAP_KEY_ID, APPLE_IAP_ISSUER_ID, APPLE_IAP_PRIVATE_KEY (the .p8
// contents, "\n" escapes allowed). Create under App Store Connect > Users and
// Access > Integrations > In-App Purchase.

async function appleJwt(): Promise<string> {
  const keyId = process.env.APPLE_IAP_KEY_ID;
  const issuer = process.env.APPLE_IAP_ISSUER_ID;
  const pem = process.env.APPLE_IAP_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!keyId || !issuer || !pem) throw new Error("apple_not_configured");
  const key = await importPKCS8(pem, "ES256");
  return new SignJWT({ bid: APPLE_BUNDLE_ID })
    .setProtectedHeader({ alg: "ES256", kid: keyId, typ: "JWT" })
    .setIssuer(issuer)
    .setIssuedAt()
    .setExpirationTime("10m")
    .setAudience("appstoreconnect-v1")
    .sign(key);
}

export async function fetchAppleSubscription(transactionId: string): Promise<unknown | null> {
  const jwt = await appleJwt();
  // Production first; sandbox/TestFlight transactions answer 404 there.
  for (const host of ["api.storekit.itunes.apple.com", "api.storekit-sandbox.itunes.apple.com"]) {
    const res = await fetch(`https://${host}/inApps/v1/subscriptions/${encodeURIComponent(transactionId)}`, {
      headers: { Authorization: `Bearer ${jwt}` },
      cache: "no-store",
    });
    if (res.ok) return res.json();
    if (res.status !== 404) throw new Error(`apple_http_${res.status}`);
  }
  return null;
}

// ---- Google Play Developer API --------------------------------------------
// Env: IRONLOG_PLAY_SERVICE_ACCOUNT (JSON or base64), falling back to the
// Firebase one. That service account must be invited in Play Console >
// Users and permissions with "View financial data" + "Manage orders and
// subscriptions".

function playCredentials(): Record<string, string> {
  const raw = (process.env.IRONLOG_PLAY_SERVICE_ACCOUNT ?? process.env.IRONLOG_FIREBASE_SERVICE_ACCOUNT ?? "").trim();
  if (!raw) throw new Error("google_not_configured");
  return JSON.parse(raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8"));
}

export async function fetchGoogleSubscription(purchaseToken: string): Promise<unknown | null> {
  const auth = new GoogleAuth({
    credentials: playCredentials(),
    scopes: ["https://www.googleapis.com/auth/androidpublisher"],
  });
  const client = await auth.getClient();
  const token = (await client.getAccessToken()).token;
  const res = await fetch(
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${ANDROID_PACKAGE}/purchases/subscriptionsv2/tokens/${encodeURIComponent(purchaseToken)}`,
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" },
  );
  if (res.status === 404 || res.status === 410) return null;
  if (!res.ok) throw new Error(`google_http_${res.status}`);
  return res.json();
}
