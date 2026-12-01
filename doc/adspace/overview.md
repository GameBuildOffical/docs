# AdSpace integration overview

GameBuild AdSpace separates ad delivery from ad-spot ownership and revenue settlement:

```text
GameBuild backend                         Game client
Creatives, campaigns, targeting  ──────> Fetch and display ads
              ^                              │
              └──── impressions/clicks ──────┘

AdSpotNFT + AdSpotMarket                 Publisher wallet
Ownership, rentals, trades, earnings ──> Claim earnings
```

## Standard publisher flow

1. Register the game, placement dimensions, and display context in the backend.
2. Store a stable `placementId` for each location. It may map to an existing `spotId`.
3. Fetch eligible ads when the game starts or enters the relevant scene.
4. Validate time, creative type, and destination before rendering.
5. Report impressions and clicks through a trusted server path; do not calculate revenue from client data alone.
6. Read the on-chain claimable balance and submit a withdrawal transaction from the wallet page.

## Current SDK capabilities

| Capability | Status | Entry point |
| --- | --- | --- |
| Embed an ad spot | Implemented | `sdk.ad.embedAdSpot()` |
| Display a specified ad | Implemented | `sdk.ad.showTargetedAd()` |
| Fetch backend-managed ads | Backend contract pending | See [Fetch and display ads](/adspace/ad-serving) |
| Sell or buy an ad spot | Implemented | `sdk.ad.listAdSpot()` / `buyAdSpot()` |
| Auction and bid | Implemented | `createAdSpotAuction()` / `bidOnAdSpot()` |
| Pay rent | Implemented | `payAdSpotRent()` |
| Read and claim earnings | Implemented | `getClaimableEarnings()` / `claimEarnings()` |

::: info Why the ad feed is marked as pending
The current repository does not expose a public method for fetching backend-managed ads, and it contains no response type that can be verified against a production backend. This guide defines the recommended contract separately. Add it to the SDK only after the backend route and schema are confirmed.
:::

