# FORTNITELEEK

> Decentralized leeks. Zero leaks. 100% vegetable.

**FORTNITELEEK is a parody memecoin.** It contains **no leaked content, no downloads and no launcher**. It is not affiliated with Epic Games, Fortnite or CYBERLEEK. Fortnite is a trademark of Epic Games, Inc. Nothing here is financial advice.

If anyone sends you a "FortniteLeek launcher", ".bat" or "full build" – it is malware. We will never ship a download.

---

## What this is

A static, client-side website (HTML/CSS/JS, no build step) for the $FORTNITELEEK memecoin:

- **The FORTNITELEEK Edict** – three commandments: don't download "launchers", respect the vegetable, touch grass.
- **Leeks** – a gallery of real, legally photographed leeks.
- **Contract address bar** with one-click copy (filled in after launch).
- **Market card** – live price, 24h change, market cap, volume and liquidity from DexScreener's public API, refreshed every 30 s, paused when the tab is hidden.

## Run locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Configure after launch

Put the token mint address into `js/config.js`:

```js
window.FORTNITELEEK = { mint: "<MINT_ADDRESS>", chain: "solana" };
```

## Host

Push to GitHub and enable **Settings → Pages → Deploy from branch → main / root**.

## Credits

Leek photo: [Amada44](https://commons.wikimedia.org/wiki/File:Leek_on_white_background_-_0947.jpg), CC BY-SA 4.0.

## License

Code: MIT. Leek photo: CC BY-SA 4.0 (see above).
