#!/usr/bin/env node
import { saveLocalConfig, ViralRadarClient } from './client.js';
import { startMcpStdioServer } from './mcp.js';
function printHelp() {
    console.log(`
ViralRadar MCP & CLI (v0.1.0)
Viral Outlier Spy, Transcript Extractor & 3s Hook Miner for AI Agents.

USAGE:
  viralradar-mcp                        Start MCP stdio server (for Claude, Cursor, Antigravity)
  viralradar auth <email> [--url URL]   Claim 30 free credits & save API key locally
  viralradar credits                    Check remaining credits & top-up links
  viralradar spy <channel> [--videos]   Scan channel Shorts/Videos for viral outliers (3 credits)
  viralradar transcript <videoUrl>      Extract 3s hook & full clean transcript (1 credit)
  viralradar hooks <channelOrVideoUrl>  Mine 3s hook mechanisms & reusable templates (2 credits)

ENVIRONMENT VARIABLES:
  VIRALRADAR_API_KEY   Your API key (vr_live_...)
  VIRALRADAR_API_URL   Custom Cloud API endpoint (default: https://api.viralradar.dev)
`);
}
function getFlagValue(args, flag) {
    const idx = args.indexOf(flag);
    if (idx !== -1 && args[idx + 1])
        return args[idx + 1];
    return undefined;
}
async function runCli(args) {
    const cmd = args[0];
    const customUrl = getFlagValue(args, '--url');
    if (cmd === '--help' || cmd === '-h' || cmd === 'help') {
        printHelp();
        return;
    }
    if (cmd === 'auth') {
        const email = args[1];
        if (!email || email.startsWith('-')) {
            console.error('Usage: viralradar auth <your-email> [--url http://localhost:8787]');
            process.exit(1);
        }
        const client = new ViralRadarClient({ baseUrl: customUrl });
        const res = await client.signupFreeKey(email);
        if (!res.ok) {
            console.error(`❌ Signup failed (${res.error}): ${res.message}`);
            process.exit(1);
        }
        const savedPath = saveLocalConfig({
            apiKey: res.apiKey,
            email,
            ...(customUrl ? { apiBaseUrl: customUrl } : {})
        });
        console.log(`✅ Free API Key generated (${res.account.credits} credits)!`);
        console.log(`🔑 API Key: ${res.apiKey}`);
        console.log(`💾 Saved to: ${savedPath}`);
        return;
    }
    const client = new ViralRadarClient({ baseUrl: customUrl });
    if (cmd === 'credits') {
        const res = await client.getCredits();
        console.log(JSON.stringify(res, null, 2));
        if (!res.ok)
            process.exit(1);
        return;
    }
    if (cmd === 'spy') {
        const channel = args[1];
        if (!channel) {
            console.error('Usage: viralradar spy <@channel_or_url> [--videos]');
            process.exit(1);
        }
        const tab = args.includes('--videos') ? 'videos' : 'shorts';
        const res = await client.spyOutliers({ channel, tab });
        console.log(JSON.stringify(res, null, 2));
        if (!res.ok)
            process.exit(1);
        return;
    }
    if (cmd === 'transcript') {
        const videoUrl = args[1];
        if (!videoUrl) {
            console.error('Usage: viralradar transcript <youtube_url_or_id> [--lang en]');
            process.exit(1);
        }
        const language = getFlagValue(args, '--lang') ?? 'en';
        const res = await client.getTranscript({ videoUrl, language });
        console.log(JSON.stringify(res, null, 2));
        if (!res.ok)
            process.exit(1);
        return;
    }
    if (cmd === 'hooks') {
        const target = args[1];
        if (!target) {
            console.error('Usage: viralradar hooks <@channel_or_video_url>');
            process.exit(1);
        }
        const isVideo = target.includes('/watch') || target.includes('/shorts/') || target.includes('youtu.be/');
        const res = await client.extractHooks(isVideo ? { videoUrls: [target] } : { channel: target });
        console.log(JSON.stringify(res, null, 2));
        if (!res.ok)
            process.exit(1);
        return;
    }
    console.error(`Unknown command: "${cmd}". Run 'viralradar --help' for usage.`);
    process.exit(1);
}
const cliArgs = process.argv.slice(2);
if (cliArgs.length === 0 || cliArgs[0] === '--mcp') {
    startMcpStdioServer().catch((err) => {
        console.error('Fatal MCP Server Error:', err);
        process.exit(1);
    });
}
else {
    runCli(cliArgs).catch((err) => {
        console.error('CLI Error:', err);
        process.exit(1);
    });
}
