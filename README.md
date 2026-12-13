# reality-ai-studio-
## Generation and gallery

The site sends generation requests only to the existing Reality Worker. It does not
load third-party SDKs or accept keys from a visitor. The 36 historical options are
accounted for in `model-catalog.mjs`. Key-dependent, billable third-party and other
unverified routes are excluded from the public UI; only the existing
production-verified Cloudflare Schnell route is enabled. Workers AI usage is
subject to the account plan and quota; this release does not change either. Its selected size is the verified service default (1024 × 1024);
the request contract is unchanged. Klein is marked as isolated-test only until its
production version passes the release gate. No automatic provider fallback is made.

New generated image bytes go into the browser's IndexedDB, independent of the Worker
process. The 12 latest are retained on the same origin/profile; this is neither a
backup nor cross-device sync. Historic HTTPS entries remain visible and are not
automatically migrated to binary storage. Reference editing is not enabled here.

Run `npm ci && npm test` for mocked gateway and storage regression tests. They make
no inference calls and consume no provider credits.
