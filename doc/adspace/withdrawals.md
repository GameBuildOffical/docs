# Earnings and withdrawals

AdSpotMarket uses a pull-payment model. Trade proceeds accumulate in the contract's `claimable(address)` mapping, and the recipient wallet calls `claim()` to withdraw them.

## Read the claimable balance

This is a read-only call and does not require a signature:

```ts
const address = await signer.getAddress()
const claimable = await sdk.ad.getClaimableEarnings(address)
console.log(`Claimable: ${claimable}`)
```

The result is a decimal string converted with `formatEther()`. Do not convert it to a JavaScript `number` for precise financial calculations.

## Submit a withdrawal

```ts
const claimable = await sdk.ad.getClaimableEarnings(await signer.getAddress())

if (sdk.blockchain.parseEther(claimable) > 0n) {
  const receipt = await sdk.ad.claimEarnings()
  console.log('Withdrawal transaction:', receipt?.hash)
}
```

`claimEarnings()` calls `claim()` from the current signer and waits for one confirmation. It cannot redirect earnings to an arbitrary address; the contract pays the balance associated with the calling wallet.

## Recommended wallet-page state

```ts
type WithdrawalState =
  | { status: 'idle'; amount: string }
  | { status: 'signing'; amount: string }
  | { status: 'confirming'; hash: string }
  | { status: 'success'; hash: string }
  | { status: 'error'; message: string }
```

1. Read the wallet address and chain ID after connection.
2. Confirm that the wallet network matches the SDK `chain` setting.
3. Display both the claimable balance and the gas balance.
4. Disable duplicate submission while the wallet is signing.
5. After receiving a transaction hash, wait for confirmation and refresh the balance.

## Common errors

| Error | Cause and resolution |
| --- | --- |
| `AdSpotMarket contract address not configured` | Add `contractAddresses.adSpotMarket` during initialization |
| `contract runner does not support sending transactions` | A provider is configured, but no signer is attached |
| Wallet rejects the request | Keep the page state recoverable and let the user try again |
| Claimable balance is `0.0` | The wallet has no earnings or is connected to the wrong account/network |
| Transaction reverts | Check network, gas, calling wallet, and contract events |

::: warning Meaning of “withdrawal”
This operation claims native-token earnings accumulated in AdSpotMarket. It is not a fiat off-ramp, cross-chain bridge, or exchange withdrawal.
:::

