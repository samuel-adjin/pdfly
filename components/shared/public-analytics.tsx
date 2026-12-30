"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// Drop query strings and fragments so tool state (filenames, tokens) never reaches analytics.
function stripUrlDetails(event: BeforeSendEvent): BeforeSendEvent {
  const url = new URL(event.url);
  url.search = "";
  url.hash = "";
  return { ...event, url: url.toString() };
}

/** Page-view analytics for public marketing/tool pages only. Never mount in private or signing routes. */
export function PublicAnalytics() {
  return <Analytics beforeSend={stripUrlDetails} />;
}
