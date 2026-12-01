# Configuration and networks

## `GameBuildOptions`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `apiKey` | `string` | Yes | GameBuild API key |
| `chain` | `SupportedChain` | No | Defaults to `eth` |
| `contractAddresses.adSpotMarket` | `string` | For market operations | AdSpotMarket contract address |
| `contractAddresses.adSpotNFT` | `string` | For NFT operations | AdSpotNFT contract address |
| `privateKey` | `string` | No | Server-side test scripts only |
| `baseUrl` | `string` | No | Custom API URL; defaults to `https://api-testnet.gamebuild.com` |
| `fetch` | `typeof fetch` | No | Injected Fetch implementation for tests or custom runtimes |

## Supported networks

| Alias | Network | Chain ID | Contract support |
| --- | --- | ---: | --- |
| `eth` | Ethereum Sepolia | 11155111 | EVM |
| `bsc` | BNB Smart Chain Testnet | 97 | EVM |
| `polygon` | Polygon Amoy | 80002 | EVM |
| `sei` | Sei Atlantic-2 Testnet | 1328 | EVM |
| `sol` | Solana Devnet | — | API only |
| `aptos` | Aptos Testnet | — | API only |

The AdSpot contract wrappers use ethers, so on-chain ad-spot operations are limited to configured EVM testnets.

## Custom API and Fetch implementation

```ts
const sdk = new GameBuildSDK({
  apiKey: 'test-key',
  baseUrl: 'https://api.example.test',
  fetch: async (url, init) => {
    console.debug('GameBuild request', url)
    return fetch(url, init)
  }
})
```

