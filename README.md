# 🎯 ViralRadar MCP (`viralradar-mcp`)

> **Give Claude Code, Cursor, Windsurf & Antigravity real-time Viral Video Intelligence.**  
> Spy competitor channel outliers (YouTube Shorts, TikTok, Instagram Reels), extract clean 3-second spoken hooks & full transcripts, and generate brand-safe hook templates — **zero local proxies, zero Playwright RAM bloat, zero anti-bot headaches.**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![MCP Compatible](https://img.shields.io/badge/MCP-Model%20Context%20Protocol-blue)](https://modelcontextprotocol.io)
[![Live API](https://img.shields.io/badge/Cloud%20API-Online%2024%2F7-brightgreen)](https://viralradar-cloud-api.viralradar-cloud-api.workers.dev)
[![viralradar-ai/viralradar-mcp MCP server](https://glama.ai/mcp/servers/viralradar-ai/viralradar-mcp/badges/score.svg)](https://glama.ai/mcp/servers/viralradar-ai/viralradar-mcp)

---

## ⚡ Quick Start (30 Seconds — 30 Free Credits Included)

### Step 1: Claim your free API key (30 Free Credits)
Get an instant key on the web at **[viralradar-cloud-api.viralradar-cloud-api.workers.dev](https://viralradar-cloud-api.viralradar-cloud-api.workers.dev)** or in 1 terminal command:

```bash
npx -y github:viralradar-ai/viralradar-mcp auth you@domain.com
```
*(Automatically generates `vr_live_...` with **30 free credits** and saves it to `~/.viralradar/config.json` — no credit card required).*

### Step 2: Add to Claude Desktop / Cursor / Antigravity / Windsurf
Add this to your MCP configuration (`mcp_config.json` / `.cursor/mcp.json` / `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "viralradar": {
      "command": "npx",
      "args": ["-y", "github:viralradar-ai/viralradar-mcp"],
      "env": {
        "VIRALRADAR_API_KEY": "vr_live_your_key_here"
      }
    }
  }
}
```

### Optional: Install as an Agent Skill (`SKILL.md`)
Copy [`skill/SKILL.md`](./skill/SKILL.md) into `.agents/skills/viralradar/SKILL.md` (or `.claude/skills/viralradar/SKILL.md`) so your coding/content agent automatically knows how to run outlier research workflows.

---

## 🛠️ Included MCP Tools

| Tool | Cost | What it does |
| :--- | :---: | :--- |
| `spy_channel_outliers` | **3 cr** | Scans recent Shorts/Videos/Reels on a channel, computes baseline **median & P90 views**, ranks breakout **Outliers** (e.g. `6.4x` median), and separates **factual observations** from **strategic hypotheses**. |
| `get_video_transcript` | **1 cr** | Extracts clean timestamped captions, exact **first-3-seconds spoken hook**, first-10-seconds setup, and word count. |
| `extract_hook_patterns` | **2 cr** | Mines top outlier openings, classifies psychological mechanisms (`CONTRARIAN_SHOCK`, `CURIOSITY_GAP`, `NUMBERED_PROOF`, `TIME_COMPRESSION`, `PAIN_CALLOUT`, `DIRECT_CHALLENGE`), and outputs sanitized `{product}` / `{pain}` templates. |
| `check_credit_balance` | **0 cr** | Displays remaining credits, recent usage ledger, and instant top-up links. |

---

## 💻 Standalone CLI Usage

Prefer the terminal or shell scripts? `viralradar-mcp` doubles as a fast CLI:

```bash
# Scan a YouTube Shorts channel for viral outliers
npx -y github:viralradar-ai/viralradar-mcp spy @mkbhd

# Scan long-form videos instead of Shorts
npx -y github:viralradar-ai/viralradar-mcp spy @veritasium --videos

# Extract exact 3-second hook + full transcript
npx -y github:viralradar-ai/viralradar-mcp transcript https://www.youtube.com/shorts/VIDEO_ID

# Mine reusable hook templates from a competitor channel
npx -y github:viralradar-ai/viralradar-mcp hooks @cleoabram

# Check credit balance & top-up links
npx -y github:viralradar-ai/viralradar-mcp credits
```

---

## 💬 Example Prompts for Your AI Agent

- *"Use ViralRadar to spy `@cleoabram` Shorts, find every outlier above 2.5x median views, and tell me what patterns they share."*
- *"Extract the transcript and 3-second hook mechanisms from `@mkbhd`'s top 3 outlier Shorts, then write 5 script hooks for my AI SaaS product."*
- *"Compare the outlier distribution of `@fireship` vs `@theprimeagen` and build a 7-day Shorts calendar based on their winning hooks."*

---

## 🔍 Glama MCP Directory & Online Inspector

You can inspect and test **ViralRadar MCP** directly on **[Glama (`glama.ai/mcp/servers/viralradar-ai/viralradar-mcp`)](https://glama.ai/mcp/servers/viralradar-ai/viralradar-mcp)** before installing it locally:
- Browse all 4 registered MCP tool schemas and check the server's security & quality score.
- Test the server online in your browser using the **[Glama MCP Inspector](https://glama.ai/mcp/inspector)**.

<a href="https://glama.ai/mcp/servers/viralradar-ai/viralradar-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/viralradar-ai/viralradar-mcp/badges/card.svg" alt="ViralRadar MCP server" />
</a>

---

## 💳 Credit Pricing (Pay-As-You-Go, Never Expires)

- **Free Trial:** `30 credits` (\$0 — instant via CLI or [Web Portal](https://viralradar-cloud-api.viralradar-cloud-api.workers.dev))
- **Starter Pack:** `500 credits` (\$12 — ~166 channel scans or 500 transcripts)
- **Growth Pack:** `2,500 credits` (\$39 — 35% discount for agencies & heavy automation)

---

## 🧰 More MCP Tools by ViralRadar AI

- **[SiteIntel MCP (`siteintel-mcp`)](https://github.com/viralradar-ai/siteintel-mcp)** — Give Claude & Cursor clean webpage-to-Markdown reading, 55+ tech-stack detection, DNS/Email (MX/SPF/DMARC) X-Ray, SEO/Security auditing & B2B lead/sitemap extraction (**20 free credits, then \$1.50 for 200 credits — never expires**).

## License

MIT © [ViralRadar AI](https://github.com/viralradar-ai)
