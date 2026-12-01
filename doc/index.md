---
layout: home
hero:
  name: GameBuild SDK
  text: In-game advertising meets Web3
  tagline: A TypeScript SDK for game developers and a practical AdSpace integration guide for ad-spot publishers.
  image:
    src: https://framerusercontent.com/images/5NrQqL9SSptppnwLStwcy6FsW2U.png
    alt: GameBuild
  actions:
    - theme: brand
      text: Get started in 5 minutes
      link: /guide/getting-started
    - theme: alt
      text: Explore AdSpace
      link: /adspace/overview
features:
  - title: In-game ad delivery
    details: Define placements, fetch backend-managed ads, render creatives, and report impressions and clicks.
  - title: On-chain ad-spot trading
    details: Sell, buy, auction, bid on, and rent AdSpot NFTs.
  - title: Earnings and withdrawals
    details: Check claimable balances and withdraw accumulated contract earnings to the connected wallet.
---

## Who this documentation is for

- **Game developers and ad-spot publishers:** create placements, display backend-assigned ads, and manage ad revenue.
- **Advertisers and ad-spot buyers:** buy, bid on, or rent AdSpot NFTs.
- **Backend developers:** manage creatives and delivery rules, then expose a cacheable, validated ad feed to game clients.

::: warning Testnet only
GameBuild SDK v2 is configured for testnets only. Do not use mainnet funds, production wallets, or mainnet private keys. Browser applications should use an injected wallet and must never bundle a private key.
:::

## Recommended reading order

1. [Install and initialize](/guide/getting-started)
2. [AdSpace overview](/adspace/overview)
3. [Fetch and display ads](/adspace/ad-serving)
4. [Earnings and withdrawals](/adspace/withdrawals)

