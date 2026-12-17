<p align="center">
  <img src="assets/banner.svg" alt="CRAWLSTR v3 — crawl. extract. index. repeat." width="100%">
</p>

<h1 align="center">CRAWLSTR v3</h1>

<p align="center">
  <b>Turn any machine into a crawl node for the decentralized web index.</b><br>
  No backend. No accounts. No central crawler. Just Nostr.
</p>

<p align="center">
  <a href="https://github.com/NostrDanish/SIP-01"><img src="https://img.shields.io/badge/protocol-SIP--01%20v1.3-black" alt="SIP-01"></a>
  <img src="https://img.shields.io/badge/kind-39697-black" alt="kind 39697">
  <img src="https://img.shields.io/badge/license-MIT-black" alt="MIT">
  <img src="https://img.shields.io/badge/node-python%203.10%2B%20%C2%B7%20browser-black" alt="runtimes">
</p>

<p align="center">
  🔴 <b>Live:</b> <a href="https://crawlstr.shakespeare.wtf">crawlstr.shakespeare.wtf</a>
</p>

---

Every page a node crawls becomes a **kind 39697 web index observation** on the shared [SIP-01](https://github.com/NostrDanish/SIP-01) index — instantly searchable by [0xSearchstr](https://0xsearchstr.shakespeare.wtf), [0xPresearchstr](https://presearchstr.shakespeare.wtf), [UNCAGED](https://uncaged.shakespeare.wtf), and any SIP-01 client. Adaptive recrawls (24h → 30d) keep the index alive.

## Two runtimes, one index

| | 🪶 **Browser scout** (this app) | 🐍 **Scrapling node** (`scrapling-node/`) |
|---|---|---|
| Runs on | Any browser, incl. a phone on WiFi | VPS / home server / Docker |
| Fetch stack | `fetch` + CORS proxy | [Scrapling](https://github.com/D4Vinci/Scrapling): TLS-impersonated HTTP → headless browser → stealth |
| JS rendering | ✗ | ✓ (Dynamic / Stealthy tiers) |
| Cloudflare-blocked sites | ✗ | ✓ (best effort, `solve_cloudflare`) |
| Queue / state | IndexedDB | SQLite (WAL) |
| Publishes | kind 39697, `source=crawlstr/v3` | kind 39697, `source=crawlstr/v3+scrapling` |

Both sign with a per-device anonymous indexer key and speak byte-identical SIP-01. Run one, or run both.

## Quickstart

**Browser scout**

```bash
git clone https://github.com/SIP-01/Crawlstr-v3.git && cd Crawlstr-v3
npm install && npm run dev
```

Open the printed URL → paste a seed URL, import a link list, or hit **Random Scout** → **Start Crawling**.

**Headless node** — see [`scrapling-node/`](scrapling-node/README.md):

```bash
cd scrapling-node
docker compose up -d        # or: pip install -r requirements.txt && python -m sip01_node
```

## How it works

```mermaid
flowchart TD
    A[Seed URL · link list · Random Scout bundle] --> B[Admission gate<br>SSRF guard · trap filters · robots.txt]
    B --> C[Fetch<br>browser: fetch/proxy · node: Scrapling tier ladder]
    C --> D[Parse<br>title · description · links · language]
    D --> E[SHA-256 hash<br>dedup + change detection]
    E --> F[Sign kind 39697<br>per-device indexer key]
    F --> G[(Nostr relays)]
    G --> H[0xSearchstr · 0xPresearchstr · UNCAGED · your fork]
    E -.changed?.-> A
```

## What it publishes

```json
{
  "kind": 39697,
  "content": "{\"title\":\"Example Page\",\"description\":\"A page about...\"}",
  "tags": [
    ["d", "widx:3641c5f2274c5471278ab5bf1df6d185"],
    ["u", "https://example.com/page"],
    ["x", "13c3940b2829e9397d43d54f0145c6b3f792ebbe13674ac6e5de1b354a1b3e7a"],
    ["v", "1"], ["l", "en"], ["source", "crawlstr/v3"],
    ["network", "clearnet"], ["type", "page"],
    ["t", "nostr"], ["t", "opensource"],
    ["alt", "Web index observation: Example Page"]
  ]
}
```

`d` = URL identity (same across every indexer → independent-observation count) · `x` = content agreement hash · full schema in [NIP.md](NIP.md) and the [canonical spec](https://github.com/NostrDanish/SIP-01/blob/main/public/spec/SIP-01.md).

## Bring your own links (and services)

The app ships **no bundled link lists** — the corpus is yours.

- **Lists tab** — paste links or upload a file (.txt, .csv, .json — any text with URLs in it). Lists are saved on this device (IndexedDB), normalized and deduped per SIP-01 §7, and indexed only when you press **Index now**. The list *is* the crawl plan: links are not followed from its pages unless you enable it.
- **Shared topic taxonomy** — Crawlstr and Indexstr use the same canonical topic IDs and identical deterministic scoring over meta keywords, title, the first four H1/H2 headings, description and URL path. List-level tags travel with each queued URL; page-derived tags fill remaining slots before a SIP-01 kind 39697 event is published. Custom IDs are normalized to lowercase hyphenated values.
- **Submit your service** — publishes a kind 39698 capability announcement (ORBSTR) signed by your device indexer key, and queues your service pages as observations carrying `role`/`proto` tags. Withdraw replaces the listing with a "withdrawn" status.

## Why it's different

Most "decentralized search" projects still run centralized crawlers. Crawlstr makes **every node a crawler** — opt-in, transparent, resource-aware.

- 🎲 **Random Scout** — one button: 5 fresh starting points from *your* lists, weighted toward fresh/rare corners of the web
- 📋 **Bring your own links** — paste, drag-and-drop or upload link lists (.txt/.csv/.json/.md/.tsv); add topic tags, filter and sort your local library, then index on demand. Service owners can submit a service: its pages get indexed with `role`/`proto` tags and a **kind 39698** capability listing goes out so agents can discover it
- 🔁 **Adaptive freshness** — changed → recrawl in 24h, unchanged → backs off to 30d; every recrawl is a liveness signal
- 🕵️ **Pseudonymous by design** — per-device indexer keypair, never your Nostr identity; events carry page metadata, never queries
- 🐌 **Polite to a fault** — robots.txt, ≤1 in-flight per domain, 5–8s pacing, crawl-trap guards, 7-day negative cache
- 📦 **Offline-first** — zero-ack observations wait in an outbox; "published" means relay-ACKed, never merely-built
- 💓 **Network heartbeat** — kind 16919, counters coarsened to two significant figures before signing

## Relay pool

SIP-01 index relays, NIP-50 search relays, and broad write relays — custom relays merge in via Settings; every relay is NIP-11 probe-able from the dashboard:

`relay-na1.metanomalist.com` · `test-sip-relay.sip-01test.workers.dev` · `sip-relay-2/3/4 *.workers.dev` · `relay.nostr.band` · `relay.ditto.pub` · `search.nos.today` · `relay.noswhere.com` · `jskitty.cat/nostr` · `relay.primal.net` · `relay.damus.io` · `nostr.hifish.org` · Tor `.onion` twin

## Honest limitations (browser runtime)

- **CORS** — direct fetch first, first-party proxy fallback (the proxy sees fetched URLs — never queries, never identity; dashboard shows the split)
- **No JS rendering** — SPAs yield thin content. The Scrapling node closes exactly this gap.
- **Background throttling** — mobile browsers may suspend tabs; the node is most effective while the tab is active
- **SSRF guard** — private/loopback/CGNAT/metadata targets refused on every path, redirects re-checked

<details>
<summary><b>Changelog: v1 → v2 → v3</b></summary>

| | v1 | v2 | v3 (this) |
|---|---|---|---|
| Recrawls | Never — index went stale | Adaptive 24h→30d, liveness republish | kept |
| Failures | 3 flat retries, forgotten | permanent/transient taxonomy, 7d negative cache | kept |
| Dispatch | one serial loop | event-driven, 2 slot runners | robots warm-up is a **scheduled request on the domain lane** — the v2 zero-throughput self-deferral bug is regression-tested dead |
| Trap defense | path-word regex | session keys, query complexity, repeats | + period-2 generator loops, `JSSESSIONID` variants |
| Backoff | — | jitter-after-cap (72min hour) | cap **after** jitter — 1h ceiling is hard |
| Abort | — | `waitForWake` could hang | already-aborted resolves instantly |
| Heartbeat | — | raw counters | coarsened to 2 significant figures |
| Modes | several | several | one-button **Random Scout** |

Source tags: v1 `crawlstr/1` · v2 `crawlstr/v2` · v3 `crawlstr/v3` — all valid SIP-01.

</details>

## Ecosystem

| Project | Role |
|---|---|
| **Crawlstr v3** (this) | Lightweight scout → SIP-01 publisher |
| [Indexstr v3](https://github.com/SIP-01/indexstr-v3) | Distributed indexing network w/ user link lists + sharding |
| [SIP-01](https://github.com/NostrDanish/SIP-01) | Canonical spec + explorer |
| [ORBSTR](https://github.com/SIP-01/Orbstr) | Agent/tool directory — kind 39698 capability announcements (Crawlstr publishes these for submitted services); observations may carry `role`/`proto`/`a` (spec v1.3) |
| [0xSearchstr](https://github.com/NostrDanish/0xSearchstr) · [0xPresearchstr](https://github.com/NostrDanish/0xPresearchstr) · [UNCAGED](https://github.com/NostrDanish/UNCAGED-ENGINE) | Search engines → SIP-01 readers |

**Crawlstr finds. Indexstr maintains. Nostr distributes. Searchstr searches.**

## Privacy, honestly

No login. No tracking. Observations signed by a per-device key — never your identity. Events contain page metadata only. Relay operators see the event + your IP (that's how Nostr works); use a VPN or Tor — we recommend [NymVPN](https://nym.com/pricing?ref=aYPKAFmGpJi).

## License

MIT · *Vibed with [Shakespeare](https://shakespeare.diy)*
