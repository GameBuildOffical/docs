# Trade and rent ad spots

These methods send on-chain transactions and require configured contract addresses and a signer. Amounts are decimal strings in the network's native currency; the SDK converts them to wei.

## Fixed-price listing

```ts
const receipt = await sdk.ad.listAdSpot('0xAdSpotNftAddress', '42', '0.05')
console.log(receipt?.hash)
```

The SDK first approves AdSpotMarket to transfer the NFT, then creates the listing. The wallet will normally request two signatures.

## Buy an ad spot

```ts
await sdk.ad.buyAdSpot('0xAdSpotNftAddress', '42', '0.05')
```

Confirm the current price from a trusted source first. The `price` value is also sent as the transaction `value`.

## Create an auction and bid

```ts
const startTime = Math.floor(Date.now() / 1000) + 300
const endTime = startTime + 7 * 24 * 60 * 60

await sdk.ad.createAdSpotAuction(
  '0xAdSpotNftAddress', '42', startTime, endTime, '0.02'
)
await sdk.ad.bidOnAdSpot('0xAdSpotNftAddress', '42', '0.03')
```

## Pay rent and inspect the renter

```ts
await sdk.ad.payAdSpotRent('0xAdSpotNftAddress', '42', '0.01')

const renter = await sdk.ad.getAdSpotRenter('42')
const expiry = await sdk.ad.getAdSpotRentalExpiry('42')
const isActive = renter !== '0x0000000000000000000000000000000000000000'
  && expiry > Math.floor(Date.now() / 1000)
```

## Set ad content

```ts
const nft = sdk.blockchain.getAdSpotNFTContract()
const tx = await nft.setAdContent('42', 'https://cdn.example.com/ad.json')
const receipt = await nft.waitForTransaction(tx)
```

Use immutable or versioned metadata URLs, and validate both the protocol and content type at the application layer.

