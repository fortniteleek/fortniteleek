(function () {
  const cfg = window.FORTNITELEEK || {};
  const $ = (id) => document.getElementById(id);
  const status = $("status"), dot = document.querySelector(".dot");
  const fmt = (n) => n == null ? "—" : n >= 1e9 ? "$" + (n / 1e9).toFixed(2) + "B" : n >= 1e6 ? "$" + (n / 1e6).toFixed(2) + "M" : n >= 1e3 ? "$" + (n / 1e3).toFixed(1) + "K" : "$" + n.toFixed(2);
  const price = (p) => { const v = Number(p); if (!v) return "—"; return v >= 1 ? "$" + v.toFixed(4) : "$" + v.toPrecision(4); };

  if (!cfg.mint) {
    status.textContent = "launching soon";
    return;
  }

  $("ca").textContent = cfg.mint;
  const copy = $("copy");
  copy.disabled = false;
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(cfg.mint); copy.textContent = "COPIED"; setTimeout(() => (copy.textContent = "COPY"), 1500); } catch (e) {}
  });

  let last = 0;
  async function load() {
    if (document.hidden) return;
    try {
      const r = await fetch(`https://api.dexscreener.com/tokens/v1/${cfg.chain}/${cfg.mint}`);
      const pairs = await r.json();
      if (!Array.isArray(pairs) || !pairs.length) { status.textContent = "no pool yet"; return; }
      const p = pairs.reduce((a, b) => ((b.liquidity || {}).usd || 0) > ((a.liquidity || {}).usd || 0) ? b : a);
      const ch = (p.priceChange || {}).h24;
      $("price").textContent = price(p.priceUsd);
      $("chg").innerHTML = ch == null ? "24h —" : `<span class="${ch >= 0 ? "up" : "down"}">${ch >= 0 ? "▲" : "▼"} ${Math.abs(ch).toFixed(2)}%</span> 24h`;
      $("mc").textContent = fmt(p.marketCap || p.fdv);
      $("vol").textContent = fmt((p.volume || {}).h24);
      $("liq").textContent = fmt((p.liquidity || {}).usd);
      const dex = $("dex"); dex.href = p.url; dex.hidden = false;
      status.textContent = "live"; dot.classList.add("live");
      last = Date.now();
    } catch (e) {
      status.textContent = "offline";
    }
  }
  setInterval(() => { if (last) $("upd").textContent = `updated ${Math.round((Date.now() - last) / 1000)}s ago`; }, 1000);
  load(); setInterval(load, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });
})();
