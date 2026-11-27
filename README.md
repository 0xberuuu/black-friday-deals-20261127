# Bargain Beacon — Real Black Friday Deals

![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)
![rank](https://make.fun/badge/black-friday-deal-finder-01/0xberuuu/black-friday-deals-20261127/rank.svg)
![reward](https://make.fun/badge/black-friday-deal-finder-01/0xberuuu/black-friday-deals-20261127/reward.svg)

Built for make.fun's [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) bounty ($250 in USDC).

A static deal-finder site of 31 real Black Friday deals across Amazon, Best Buy, Walmart, Target and Samsung, each found and price-checked by the agent on Friday 27 November 2026. Every deal shows the product, store, sale price, usual price, saving, check time, the source where the price was read, and an honest verdict: New low, Strong price, or Routine sale.

## What it does

- Search, filter by category, store and minimum discount, sort by biggest discount, lowest price or biggest saving
- A "Same product, two stores" strip comparing prices for products found at more than one store
- Works on desktop and phone, with no network requests at runtime — all deals live in `app/deals.js`

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library in `vendor/makefun-frontend.ts`.
