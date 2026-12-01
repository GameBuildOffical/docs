# Multichain asset management

The `sdk.asset` module provides a common testnet-facing model for deploying, reading, updating, transferring, and tracking game assets across multiple chains. It normalizes chain-specific deployment details into a `MultichainAsset` record whose `deployments` field is keyed by chain alias.

::: warning Experimental API-backed feature
This module is present in the SDK source, but it is not a standalone on-chain indexer. Deployment, live reads, metadata updates, bridging, transfers, and cross-game usage call GameBuild testnet API endpoints and require those backend routes to be available for your API key. Verify endpoint availability with the GameBuild team before integrating.
:::

## What the module supports

- Deploy one logical asset to one or several configured testnets.
- Normalize the deployed contract address, token ID, transaction hash, token standard, and status for each chain.
- Read ownership and metadata for a tracked asset on a selected chain.
- Update metadata on one or more selected chains through the GameBuild API.
- Request a bridge deployment on a new target chain.
- Transfer an asset and keep an in-memory transfer record.
- Retrieve and filter assets tracked by the current `Asset` instance.
- Register cross-game usage through the GameBuild API.

All configured networks are testnets. Do not use production wallets or mainnet funds.

## Supported chains and current scope

| Alias | Configured network | Chain ID | Runtime access | Asset standard selected by the SDK | Current scope |
| --- | --- | ---: | --- | --- | --- |
| `eth` | Ethereum Sepolia | `11155111` | EVM RPC + GameBuild API | NFT: ERC-721; FT: ERC-1155 | API-backed deploy, read, metadata update, bridge, transfer, and local indexing |
| `bsc` | BNB Smart Chain Testnet | `97` | EVM RPC + GameBuild API | NFT: ERC-721; FT: ERC-1155 | Same asset-module scope as `eth` |
| `polygon` | Polygon Amoy | `80002` | EVM RPC + GameBuild API | NFT: ERC-721; FT: ERC-1155 | Same asset-module scope as `eth` |
| `sei` | Sei Atlantic-2 Testnet | `1328` | EVM RPC + GameBuild API | NFT: ERC-721; FT: ERC-1155 | Same generic asset-module calls; no chain-specific asset adapter is exposed |
| `sol` | Solana Devnet | N/A | GameBuild API only | SPL | No Solana client or direct RPC transaction implementation in this SDK |
| `aptos` | Aptos Testnet | N/A | GameBuild API only | MoveNFT | No Aptos client or direct RPC transaction implementation in this SDK |

The token standard is selected locally by the asset type and chain alias. This selection does not itself prove that a contract or token program has been deployed; use the returned per-chain `status`, transaction hash, and backend response to confirm the operation.

## Initialize the SDK

The current asset-module implementation reads `GAMEBUILD_API_KEY` from the environment when it creates its API client. Set it before starting the process, even if the same key is also supplied to `GameBuildSDK`:

```bash
export GAMEBUILD_API_KEY=your_testnet_api_key
```

```ts
import { GameBuildSDK } from 'gamebuild-sdk'

const sdk = new GameBuildSDK({
  apiKey: process.env.GAMEBUILD_API_KEY!,
  chain: 'eth'
})
```

The constructor's `chain` selects the `Blockchain` instance used for logging and legacy fallbacks. Each multichain asset method receives its own explicit chain alias.

## Deploy an asset on multiple chains

`deployAsset` accepts one chain alias or an array. Calls for multiple chains run concurrently. A failure on one chain is recorded as `failed` and does not automatically roll back successful deployments on other chains.

```ts
const asset = await sdk.asset.deployAsset(
  ['eth', 'bsc', 'polygon'],
  {
    name: 'Founder Sword',
    type: 'NFT',
    owner: '0xYourTestnetWallet',
    metadata: {
      description: 'Season-zero reward',
      image: 'ipfs://bafy.../sword.png',
      attributes: [
        { trait_type: 'Rarity', value: 'Legendary' }
      ]
    }
  }
)

console.log(asset.id)

for (const [chain, deployment] of Object.entries(asset.deployments)) {
  console.log(chain, deployment?.status, deployment?.transactionHash)
}
```

The returned `asset.id` is the GameBuild logical asset identifier used by the remaining asset APIs. Store it in your own persistent database; the SDK's local index is not persisted between process restarts.

## Read live data for one chain

`getAssetData` requires the asset to exist in the current SDK instance's local index and to have a deployment entry for the requested chain. It then calls the GameBuild API for current ownership and metadata.

```ts
const ethereumData = await sdk.asset.getAssetData(asset.id, 'eth')

console.log({
  owner: ethereumData.owner,
  contract: ethereumData.contractAddress,
  tokenId: ethereumData.tokenId,
  standard: ethereumData.standard,
  status: ethereumData.status,
  metadata: ethereumData.metadata
})
```

## Update metadata across chains

```ts
await sdk.asset.updateAssetMetadata(
  asset.id,
  {
    level: 12,
    durability: 84
  },
  ['eth', 'bsc']
)
```

The SDK sends one backend request containing all target chains and merges the new fields into its local metadata only after that request succeeds. Treat backend atomicity as an API contract that must be confirmed in your environment; the client does not perform an on-chain rollback.

## Request a bridge deployment

```ts
const solanaDeployment = await sdk.asset.bridgeAsset(asset.id, 'sol')

console.log(
  solanaDeployment.status,
  solanaDeployment.standard,
  solanaDeployment.transactionHash
)
```

`bridgeAsset` delegates locking and wrapped-asset creation to the GameBuild API. The SDK does not contain bridge contracts, proof verification, or a Solana/Aptos transaction client. Do not describe a bridge as complete until the returned transaction has been independently confirmed.

## Transfer and cross-game usage

```ts
await sdk.asset.transferAsset(
  asset.id,
  '0xCurrentOwner',
  '0xNewOwner',
  'polygon'
)

await sdk.asset.useAssetAcrossGames(asset.id, 'game-arena-01')
```

The current `transferAsset` backend request sends `assetId`, `from`, and `to`; the optional chain is used by the SDK's local record but is not included in that backend payload. Confirm the backend's chain-selection behavior before using transfers in a multichain workflow.

## Local asset index

The query helpers are synchronous because they read in-memory maps maintained by the current `Asset` instance:

```ts
const sameAsset = sdk.asset.getAsset(asset.id)

const allTrackedAssets = sdk.asset.listAssets()
const deployedOnBsc = sdk.asset.listAssets('bsc')

const thisAssetTransfers = sdk.asset.getTransferHistory(asset.id)
const allSessionTransfers = sdk.asset.getTransferHistory()
```

| Method | Data source | Persistence |
| --- | --- | --- |
| `getAsset(assetId)` | Current SDK instance | Memory only |
| `listAssets(chain?)` | Current SDK instance | Memory only |
| `getTransferHistory(assetId?)` | Transfers initiated through the current instance | Memory only |
| `getAssetData(assetId, chain)` | Local deployment record plus GameBuild API live data | Local prerequisite; remote read |

For production-style indexing, persist logical asset IDs and deployment records in your own database and reconcile them against confirmed chain transactions or an approved indexing service.

## API reference

| Method | Returns | Notes |
| --- | --- | --- |
| `deployAsset(chains, metadata)` | `Promise<MultichainAsset>` | One or multiple testnet aliases |
| `getAssetData(assetId, chain)` | `Promise<ChainDeployment & { owner; metadata }>` | Requires a local deployment record |
| `updateAssetMetadata(assetId, metadata, chains)` | `Promise<boolean>` | API-backed multi-chain update |
| `bridgeAsset(assetId, targetChain)` | `Promise<ChainDeployment>` | API-orchestrated bridge request |
| `transferAsset(assetId, from, to, chain?)` | `Promise<boolean>` | Backend call plus local history update |
| `useAssetAcrossGames(assetId, gameId)` | `Promise<void>` | Registers usage through the API |
| `getAsset(assetId)` | `MultichainAsset \| undefined` | Memory only |
| `listAssets(chain?)` | `MultichainAsset[]` | Memory only |
| `getTransferHistory(assetId?)` | `AssetTransferRecord[]` | Memory only |

`createToken(asset, type)` remains available for backward compatibility but is deprecated. New integrations should use `deployAsset`.

## Error handling and deployment checks

```ts
import { SDKError } from 'gamebuild-sdk'

try {
  const deployed = await sdk.asset.deployAsset(['eth', 'bsc'], {
    name: 'Arena Pass',
    type: 'NFT',
    owner: '0xYourTestnetWallet'
  })

  const failures = Object.values(deployed.deployments)
    .filter(result => result?.status === 'failed')

  if (failures.length > 0) {
    console.error('Partial deployment failure', failures)
  }
} catch (error) {
  if (error instanceof SDKError) {
    console.error(error.message, error.cause)
  }
}
```

Always inspect every requested chain entry. `deployAsset` can return a record containing failed deployments without rejecting the entire call.
