// Create a Temp Postal inbox and wait for a verification message.
// Docs: https://temppostal.com/developers
//
// Usage:
//   TEMP_POSTAL_API_KEY=your_key node examples/create-inbox.mjs
//
// API keys are created in the dashboard on paid plans:
// https://temppostal.com/pricing

import { waitForMessage, extractCode } from "./poll-for-otp.mjs";

const API_BASE = "https://temppostal.com/api/v1";
const API_KEY = process.env.TEMP_POSTAL_API_KEY;

if (!API_KEY) {
  throw new Error("Set TEMP_POSTAL_API_KEY first. Keys are on paid plans: https://temppostal.com/pricing");
}

async function createInbox() {
  const res = await fetch(`${API_BASE}/inbox`, {
    method: "POST",
    headers: { "x-api-key": API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  if (!res.ok) throw new Error(`Create inbox failed: ${res.status} ${await res.text()}`);
  return res.json();
}

async function listMessages(address) {
  const res = await fetch(`${API_BASE}/inbox/${encodeURIComponent(address)}`, {
    headers: { "x-api-key": API_KEY },
  });
  if (!res.ok) throw new Error(`List messages failed: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.messages ?? data;
}

const inbox = await createInbox();
const address = inbox.address ?? inbox.email ?? inbox.id;
console.log("Inbox:", address);

// Trigger your sign-up flow with the inbox address here, then:
const message = await waitForMessage({
  fetchMessages: () => listMessages(address),
  match: (m) => /verification|code|confirm/i.test(m.subject ?? ""),
  timeoutMs: 60_000,
});

console.log("Code:", extractCode(message));
