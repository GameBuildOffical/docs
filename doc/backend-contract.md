# AdSpace backend contract

Use this page when integrating the SDK with the GameBuild AdSpace backend. Routes marked **Existing** come from the current SDK source. Routes marked **Proposed** require backend confirmation before they can become stable public APIs.

| Method | Path | Status | Purpose |
| --- | --- | --- | --- |
| `POST` | `/ad/embed` | Existing | Register or embed an ad placement |
| `POST` | `/ad/show` | Existing | Display supplied ad data |
| `POST` | `/ad/revenue` | Existing | Revenue endpoint; the SDK still returns mock data |
| `POST` | `/v2/ads/serve` | Proposed | Fetch eligible ads by game and placement |
| `POST` | `/v2/ads/events` | Proposed | Batch impression, click, and completion events |

## Authentication

```http
Content-Type: application/json
x-api-key: <GAMEBUILD_API_KEY>
```

The server should return JSON. A consistent non-2xx error shape is recommended:

```json
{
  "error": {
    "code": "PLACEMENT_NOT_FOUND",
    "message": "Unknown placementId",
    "requestId": "req_01..."
  }
}
```

## Ad-feed acceptance criteria

- `gameId + placementId` can only access configuration owned by the current API key.
- Responses include `requestId` and `expiresAt` for caching, tracing, and deduplication.
- Creative URLs use HTTPS; click destinations use an allowlist or signed redirect.
- The backend applies schedules, budgets, frequency caps, geography, and targeting.
- No inventory returns `200` with an empty array, not `404`.
- Event ingestion accepts an idempotency key so duplicate impressions cannot be billed twice.

## Backend decisions required before launch

1. Final route names and API version.
2. Permission boundaries between client and server API keys.
3. Creative fields, cache TTL, frequency limits, and ranking rules.
4. Impression and click validation, signatures, and settlement periods.
5. Reconciliation between backend revenue and on-chain `claimable` balances.

