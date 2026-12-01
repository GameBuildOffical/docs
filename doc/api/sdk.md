# SDK API reference

## `GameBuildSDK`

```ts
new GameBuildSDK(options: GameBuildOptions)
```

The instance exposes `blockchain`, `marketplace`, `ai`, `ad`, `asset`, `data`, `guild`, and `identity` modules.

## `sdk.asset`

The asset module provides API-backed multichain deployment and management plus an in-memory index for the current SDK instance. See [Multichain asset management](/assets/multichain) for the supported-chain matrix, limitations, and complete examples.

## `sdk.ad`

| Method | Returns | Signature required | Description |
| --- | --- | --- | --- |
| `listAdSpot(nftAddress, tokenId, price)` | `TransactionReceipt \| null` | Yes, usually twice | Approve and list an ad spot |
| `buyAdSpot(nftAddress, tokenId, price)` | `TransactionReceipt \| null` | Yes | Buy at the fixed price |
| `createAdSpotAuction(nftAddress, tokenId, startTime, endTime, minBid)` | `TransactionReceipt \| null` | Yes, usually twice | Approve and create an auction |
| `bidOnAdSpot(nftAddress, tokenId, bidAmount)` | `TransactionReceipt \| null` | Yes | Place a bid |
| `payAdSpotRent(nftAddress, tokenId, rentAmount)` | `TransactionReceipt \| null` | Yes | Pay rent |
| `getClaimableEarnings(address)` | `string` | No | Read earnings in native-token units |
| `claimEarnings()` | `TransactionReceipt \| null` | Yes | Withdraw the current wallet's earnings |
| `getAdSpotRenter(tokenId)` | `string` | No | Read the current renter |
| `getAdSpotRentalExpiry(tokenId)` | `number` | No | Read the Unix expiry timestamp in seconds |
| `embedAdSpot(spotId, options)` | `void` | No | Call `ad/embed` |
| `showTargetedAd(userId, adData)` | `void` | No | Call `ad/show` |
| `calculateRevenue()` | `number` | No | Compatibility API; currently returns mock random data and must not be used for settlement |

## Low-level `AdSpotNFTContract`

Access it with `sdk.blockchain.getAdSpotNFTContract()`:

- `mint(metadata)`
- `ownerOf(tokenId)` / `balanceOf(address)`
- `approve(to, tokenId)` / `setApprovalForAll(operator, approved)`
- `getApproved(tokenId)` / `isApprovedForAll(owner, operator)`
- `transferFrom(from, to, tokenId)` / `safeTransferFrom(from, to, tokenId)`
- `tokenURI(tokenId)` / `setMetadata(tokenId, metadata)`
- `getRenter(tokenId)` / `getRentalExpiry(tokenId)`
- `setAdContent(tokenId, adContentUrl)`
- `getAddress()` / `waitForTransaction(tx, confirmations?)`

## Low-level `AdSpotMarketContract`

Access it with `sdk.blockchain.getAdSpotMarketContract()`:

- `list(params)` / `buy(params)`
- `createAuction(params)` / `bid(params)`
- `payRent(nftAddress, tokenId, rentAmountWei)`
- `getClaimable(address)` / `claim()`
- `getFeeBps()` / `getFeeReceiver()`
- `getAddress()` / `waitForTransaction(tx, confirmations?)`

## Marketplace API

The API-based Marketplace is separate from the `AdSpotMarket` contract wrapper:

```ts
await sdk.marketplace.createListing(input)
await sdk.marketplace.getListing(listingId)
await sdk.marketplace.getListings(query)
await sdk.marketplace.cancelListing(listingId)
await sdk.marketplace.buyListing(listingId, buyer)
await sdk.marketplace.makeOffer(input)
await sdk.marketplace.acceptOffer(offerId)
```

## Error handling

Module errors are wrapped in `SDKError`. On-chain failures may also include an underlying ethers or RPC error:

```ts
import { SDKError } from 'gamebuild-sdk'

try {
  await sdk.ad.claimEarnings()
} catch (error) {
  if (error instanceof SDKError) {
    console.error(error.message, error.cause)
  }
}
```

