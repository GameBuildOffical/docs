# Install and initialize

## Requirements

- Node.js 18 or later
- A TypeScript or CommonJS-compatible JavaScript project
- A GameBuild API key
- An EVM wallet with testnet gas for on-chain writes

## Install

```bash
npm install gamebuild-sdk
```

## Minimal setup

```ts
import { GameBuildSDK } from 'gamebuild-sdk'

const sdk = new GameBuildSDK({
  apiKey: process.env.GAMEBUILD_API_KEY!,
  chain: 'eth'
})
```

The default chain is `eth`, which maps to Ethereum Sepolia. The API key is sent to GameBuild API in the `x-api-key` request header.

## Configure AdSpace contracts

Reading AdSpot NFT data only requires a provider. Selling, buying, bidding, renting, and withdrawing require a signer.

```ts
const sdk = new GameBuildSDK({
  apiKey: process.env.GAMEBUILD_API_KEY!,
  chain: 'bsc',
  contractAddresses: {
    adSpotMarket: '0xYourTestnetMarketAddress',
    adSpotNFT: '0xYourTestnetNftAddress'
  }
})
```

### Browser: use an injected wallet

```ts
import { BrowserProvider } from 'ethers'

const provider = new BrowserProvider(window.ethereum)
await provider.send('eth_requestAccounts', [])
const signer = await provider.getSigner()
sdk.blockchain.setSigner(signer)
```

### Server-side test script

```ts
const sdk = new GameBuildSDK({
  apiKey: process.env.GAMEBUILD_API_KEY!,
  chain: 'eth',
  contractAddresses: {
    adSpotMarket: process.env.AD_SPOT_MARKET!,
    adSpotNFT: process.env.AD_SPOT_NFT!
  },
  privateKey: process.env.TESTNET_PRIVATE_KEY
})
```

::: danger Protect private keys
Only use a testnet private key in a controlled server environment. Never expose it in frontend bundles, Git repositories, logs, or error reports.
:::

## Verify the setup

```ts
const config = sdk.blockchain.getChainConfig()
console.log(config.name, config.chainId, config.network)

const owner = await sdk.blockchain.getAdSpotNFTContract().ownerOf('1')
```

