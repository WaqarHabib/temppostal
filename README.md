# Temp Postal

Private temporary email for everyday sign-ups, trials, and downloads.

**Website:** https://temppostal.com
**Private by design. Your identity stays yours.**

Temp Postal gives you a temporary inbox in seconds, with no sign-up for the free tier. Use a throwaway address for a coupon, a webinar seat, a PDF download, or a one-time verification, and keep your real inbox for banking, healthcare, and account recovery. When the inbox expires, the spam and tracking that followed it expire too.

This repository holds public examples and integration notes for the Temp Postal API. It is maintained by the team behind Temp Postal and [Tempify](https://tempify.org). The Temp Postal service itself is proprietary; the example code here is MIT licensed (see [LICENSE](LICENSE)).

## What Temp Postal does

* Free temporary inboxes, no sign-up, receive-only, 48-hour retention
* 20+ domains to choose from
* Paid plans with longer retention (up to 30 days), multiple inboxes, and custom domains
* REST API for creating inboxes and reading messages programmatically
* Built for privacy first: your real address is never exposed to the sender

## Plans

| Plan | Price | Retention | API |
| --- | --- | --- | --- |
| Free | $0 | 48 hours | No |
| Premium | $4.99/month | 7 days | Yes |
| Developer | $19/month | 14 days | Yes, higher limits |
| Business | $49/month | 30 days | Yes, highest limits |

Current pricing and limits: https://temppostal.com/pricing

## API quick start

Create an inbox with your API key in the `x-api-key` header:

```bash
curl -X POST https://temppostal.com/api/v1/inbox \
  -H "x-api-key: $TEMP_POSTAL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

Then poll the inbox for the verification message. A complete polling helper with exponential backoff and a hard timeout is in [examples/poll-for-otp.mjs](examples/poll-for-otp.mjs), and a minimal create-and-wait flow is in [examples/create-inbox.mjs](examples/create-inbox.mjs).

```js
import { waitForMessage, extractCode } from "./examples/poll-for-otp.mjs";

const message = await waitForMessage({
  fetchMessages: () => listMessages(address),
  match: (m) => /verification code/i.test(m.subject),
  timeoutMs: 60_000,
});

const code = extractCode(message);
```

Full API documentation: https://temppostal.com/developers

## Use cases

* **Privacy:** trials, coupons, webinar seats, and downloads without handing over a permanent identifier
* **Spam control:** give each site its own address, so a leak tells you exactly who shared it
* **Testing:** sign-up, password reset, and OTP flows that do not pollute a real mailbox
* **AI agents:** give an agent a receive-only inbox for verification steps, with retention you control

## Related

* Tempify, the developer and QA companion service: https://tempify.org
* Temp Postal blog, privacy guides and explainers: https://temppostal.com/blog

## Support

Questions about the API or your account: contact@temppostal.com

## License

Example code in this repository is MIT licensed. The Temp Postal name, logo, and service are not covered by that license.
