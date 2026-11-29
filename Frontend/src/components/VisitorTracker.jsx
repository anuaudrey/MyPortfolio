/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is a visitor tracking component that monitors user activity on the website. It generates unique visitor and session IDs, and tracks navigation events for analytics purposes.
 */
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { adminApi } from "../services/adminApi";

const VISITOR_KEY = "portfolio_visitor_id";

const SESSION_KEY = "portfolio_visitor_session";

const SESSION_TIMEOUT = 30 * 60 * 1000;

const publicPages = [
  "/",
  "/about",
  "/projects",
  "/services",
  "/references",
  "/contact"
];

const temporaryStorage = new Map();

function readStorage(key) {

  try {
    return localStorage.getItem(key)
      ?? temporaryStorage.get(key);
  } catch {
    return temporaryStorage.get(key);
  }
}

function writeStorage(key, value) {

  temporaryStorage.set(key, value);

  try {
    localStorage.setItem(key, value);
  } catch {
  }
}

function generateId() {

  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  const bytes = new Uint8Array(16);

  globalThis.crypto.getRandomValues(bytes);

  return Array.from(
    bytes,
    byte => byte.toString(16).padStart(2, "0")
  ).join("");
}

function getVisitorId() {

  let visitorId = readStorage(VISITOR_KEY);

  if (!visitorId) {

    visitorId = generateId();

    writeStorage(VISITOR_KEY, visitorId);
  }

  return visitorId;
}

function getSessionId() {

  const now = Date.now();

  let session = null;

  try {

    session = JSON.parse(
      readStorage(SESSION_KEY) || "null"
    );

  } catch {

    session = null;
  }

  const sessionExpired =
    !session ||
    !session.id ||
    !Number.isFinite(session.lastActivity) ||
    now - session.lastActivity >= SESSION_TIMEOUT;

  if (sessionExpired) {

    session = {
      id: generateId(),
      lastActivity: now
    };

  } else {

    session.lastActivity = now;
  }

  writeStorage(
    SESSION_KEY,
    JSON.stringify(session)
  );

  return session.id;
}

export default function VisitorTracker() {

  const location = useLocation();

  const lastTrackedNavigation = useRef(null);

  useEffect(() => {

    const page =
      location.pathname.replace(/\/+$/, "") || "/";

    if (!publicPages.includes(page)) {
      return;
    }

    const navigationId =
      `${location.key}:${page}`;

    // Prevent duplicate tracking in React StrictMode
    if (
      lastTrackedNavigation.current === navigationId
    ) {
      return;
    }

    lastTrackedNavigation.current = navigationId;

    const trackingData = {
      visitorId: getVisitorId(),
      sessionId: getSessionId(),
      eventId: generateId(),
      page: page
    };

    adminApi.trackVisit(trackingData)
      .catch((error) => {

        console.warn(
          "Unable to record visitor activity:",
          error.message
        );

      });

  }, [location.pathname, location.key]);

  return null;
}