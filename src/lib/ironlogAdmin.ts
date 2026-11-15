import "server-only";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { getMessaging } from "firebase-admin/messaging";

// The Ironlog Firebase project is separate from this site's own project, so it
// gets its own named admin app. The service-account JSON (plain or base64)
// lives only in the IRONLOG_FIREBASE_SERVICE_ACCOUNT env var.
const APP_NAME = "ironlog";

function loadServiceAccount(): Record<string, string> {
  const raw = process.env.IRONLOG_FIREBASE_SERVICE_ACCOUNT?.trim();
  if (!raw) throw new Error("IRONLOG_FIREBASE_SERVICE_ACCOUNT is not set");
  const json = raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
  return JSON.parse(json);
}

function app(): App {
  const existing = getApps().find((a) => a.name === APP_NAME);
  if (existing) return existing;
  return initializeApp({ credential: cert(loadServiceAccount()) }, APP_NAME);
}

export const ironlogAuth = () => getAuth(app());
export const ironlogDb = () => getFirestore(app());
export const ironlogMessaging = () => getMessaging(app());
