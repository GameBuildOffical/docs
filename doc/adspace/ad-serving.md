# Fetch and display ads

The GameBuild backend owns the ad feed. A game client sends placement context; it should not download complete campaign configuration or calculate pricing itself.

## Recommended request contract

> This is a proposed SDK-to-AdSpace backend contract, not a method currently exposed by the npm package.

```ts
export interface AdListRequest {
  gameId: string
  placementId: string
  playerId?: string
  locale?: string
  platform?: 'web' | 'ios' | 'android' | 'windows' | 'macos'
  tags?: string[]
  limit?: number
}

export interface AdCreative {
  adId: string
  campaignId: string
  placementId: string
  creativeType: 'image' | 'video' | 'html'
  creativeUrl: string
  clickUrl?: string
  width?: number
  height?: number
  startsAt: string
  endsAt: string
  tracking?: { impressionUrl?: string; clickUrl?: string }
}

export interface AdListResponse {
  requestId: string
  ads: AdCreative[]
  expiresAt: string
}
```

The backend should confirm a versioned route such as `POST /v2/ads/serve`. Authenticate with `x-api-key`. In production, proxy the request through the game server so a privileged API key is not exposed in a public client.

## Display with the current SDK

```ts
await sdk.ad.embedAdSpot('lobby-banner', {
  width: 1200,
  height: 300,
  container: '#gamebuild-lobby-ad'
})

await sdk.ad.showTargetedAd('player-123', {
  adId: ad.adId,
  creativeUrl: ad.creativeUrl,
  clickUrl: ad.clickUrl,
  placementId: ad.placementId
})
```

`embedAdSpot()` and `showTargetedAd()` currently return `Promise<void>` and call `ad/embed` and `ad/show`, respectively.

## Client-side selection and validation

```ts
function selectDisplayableAd(ads: AdCreative[], now = Date.now()) {
  return ads.find((ad) => {
    const active = Date.parse(ad.startsAt) <= now && now < Date.parse(ad.endsAt)
    const safeProtocol = new URL(ad.creativeUrl).protocol === 'https:'
    return active && safeProtocol
  })
}
```

- Load creatives over HTTPS only. Isolate HTML creatives in a sandboxed iframe with a strict CSP.
- Validate `placementId`, creative type, dimensions, and validity window.
- Cache the feed only until the server-provided `expiresAt` value.
- Never settle revenue directly from client reports. Deduplicate and validate events on the server.
- Hide the placement or show house content on failure without blocking the game loop.

## Recommended display states

| State | Client behavior |
| --- | --- |
| `loading` | Reserve layout space but do not expose clickable content |
| `ready` | Record the impression only after the creative is loaded |
| `empty` | Hide the placement or show house content |
| `expired` | Clear the cache and request a fresh feed |
| `error` | Use exponential backoff; never retry every frame |

