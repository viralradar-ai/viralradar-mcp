---
name: viralradar
description: Spy competitor YouTube Shorts, TikTok, and Instagram Reels channels for viral outlier videos (views vs. channel median), extract clean timestamped video transcripts, and mine 3-second psychological hook templates. Use whenever the user asks to research viral videos, analyze competitor channels, find outlier content ideas, or extract video hooks/transcripts.
---

# ViralRadar Agent Skill

Use ViralRadar to fetch real-time competitor video metrics, outlier multipliers, transcripts, and sanitized 3-second hook templates without running local headless browsers or proxies.

## Preferred Execution (MCP Tools)

If the `viralradar` MCP server is active, call these tools directly:

1. `spy_channel_outliers` (3 credits):
   - Pass `channel` (e.g. `@mkbhd`, `https://www.youtube.com/@cleoabram`, or TikTok/Reels URL) and `tab` (`"shorts"` or `"videos"`).
   - Always keep **factual observations** (median views, P90, outlier multipliers) clearly separated from **strategic hypotheses** in your final summary.
2. `get_video_transcript` (1 credit):
   - Pass `videoUrl` (YouTube Short URL, Watch URL, or 11-character ID) to inspect `first3SecondsText`, `first10SecondsText`, and `fullText`.
3. `extract_hook_patterns` (2 credits):
   - Pass `channel` or `videoUrls` to classify psychological mechanisms (`CURIOSITY_GAP`, `CONTRARIAN_SHOCK`, `NUMBERED_PROOF`, `TIME_COMPRESSION`, `PAIN_CALLOUT`, `DIRECT_CHALLENGE`) and produce brand-free templates with `{product}` and `{pain}`.
4. `check_credit_balance` (0 credits):
   - Check remaining credits and retrieve top-up checkout URLs.

## Fallback Execution (CLI via `npx`)

If MCP tools are not mounted in the current session, run the CLI directly:

```bash
# First-time setup (claims 30 free credits & saves key to ~/.viralradar/config.json)
npx -y viralradar-mcp auth <user-email>

# Spy channel outliers (3 credits)
npx -y viralradar-mcp spy @mkbhd

# Extract video transcript & 3-second hook (1 credit)
npx -y viralradar-mcp transcript https://www.youtube.com/watch?v=dQw4w9WgXcQ

# Mine reusable hook templates from top outliers (2 credits)
npx -y viralradar-mcp hooks @mkbhd
```

## Handling Credit Exhaustion (`INSUFFICIENT_CREDITS`)

When an API call returns `INSUFFICIENT_CREDITS` (HTTP 402), present the returned `topUpLinks.starter500CreditsUrl` (\$12 for 500 credits) and `topUpLinks.pro2500CreditsUrl` (\$39 for 2,500 credits) directly to the user—these URLs already embed their API key so credits top up automatically via webhook upon payment.
