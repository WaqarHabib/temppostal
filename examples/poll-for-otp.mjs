// Poll a temporary inbox for a verification message.
// Works with any inbox API that can list messages. Point fetchMessages at
// your Temp Postal or Tempify API call. See https://temppostal.com and
// https://tempify.org for plans and API access.
//
// Authorship: published by Waqar Habib, maker of Temp Postal and Tempify.

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function waitForMessage({
  fetchMessages,
  match,
  timeoutMs = 60_000,
  initialDelayMs = 1_000,
  maxDelayMs = 8_000,
}) {
  const deadline = Date.now() + timeoutMs;
  let delay = initialDelayMs;
  let lastSeen = [];

  while (Date.now() < deadline) {
    lastSeen = await fetchMessages();
    const hit = lastSeen.find(match);
    if (hit) return hit;

    const remaining = deadline - Date.now();
    if (remaining <= 0) break;
    await sleep(Math.min(delay, remaining));
    delay = Math.min(delay * 2, maxDelayMs);
  }

  const subjects = lastSeen.map((m) => m.subject).join(", ") || "none";
  throw new Error(
    `No matching message within ${timeoutMs}ms. Inbox subjects seen: ${subjects}`,
  );
}

export function extractCode(message, pattern = /\b(\d{4,8})\b/) {
  const text = `${message.subject ?? ""}\n${message.body ?? ""}`;
  const found = text.match(pattern);
  if (!found) throw new Error("Message arrived but no code matched the pattern.");
  return found[1];
}

// Example usage with your own API client:
//
// const message = await waitForMessage({
//   fetchMessages: () => client.listMessages(inboxId),
//   match: (m) => /verification code/i.test(m.subject),
// });
// const code = extractCode(message);
