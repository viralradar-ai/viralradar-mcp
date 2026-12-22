import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { ViralRadarClient } from './client.js';
function formatApiResponse(res) {
    if (!res.ok) {
        const lines = [
            `❌ ViralRadar Error (${res.error ?? 'ERROR'}): ${res.message ?? 'Request failed.'}`
        ];
        if (res.topUpLinks) {
            lines.push('', '💳 Top up credits instantly (auto-linked to your API key):', `- Starter (500 credits / $12): ${res.topUpLinks.starter500CreditsUrl}`, `- Growth (2,500 credits / $39): ${res.topUpLinks.pro2500CreditsUrl}`);
        }
        return {
            isError: true,
            content: [{ type: 'text', text: lines.join('\n') }]
        };
    }
    const footer = typeof res.creditsRemaining === 'number'
        ? `\n\n---\n[ViralRadar Credits Charged: ${res.creditsCharged ?? 0} | Remaining: ${res.creditsRemaining} | 24h Cache: ${res.cached ? 'HIT' : 'MISS'}]`
        : '';
    return {
        content: [
            {
                type: 'text',
                text: `${JSON.stringify(res.data ?? res, null, 2)}${footer}`
            }
        ]
    };
}
export async function startMcpStdioServer() {
    const client = new ViralRadarClient();
    const server = new McpServer({
        name: 'viralradar-mcp',
        version: '0.1.0'
    });
    server.tool('spy_channel_outliers', 'Scan a YouTube Shorts/Videos, TikTok, or Instagram Reels channel to compute baseline median views, rank breakout outlier videos (e.g. 4.5x median), and separate factual observations from strategic hypotheses. Costs 3 credits.', {
        channel: z
            .string()
            .describe('Channel handle or URL, e.g. "@mkbhd", "https://www.youtube.com/@mkbhd", or TikTok/Instagram profile URL'),
        tab: z
            .enum(['shorts', 'videos'])
            .optional()
            .describe('Which tab to analyze on YouTube (defaults to "shorts")'),
        limit: z
            .number()
            .int()
            .min(5)
            .max(35)
            .optional()
            .describe('Number of recent videos to sample (default 20)'),
        minOutlierMultiplier: z
            .number()
            .min(1.0)
            .max(10.0)
            .optional()
            .describe('Minimum views/median ratio to classify as top outlier (default 1.4)')
    }, async (args) => {
        const res = await client.spyOutliers(args);
        return formatApiResponse(res);
    });
    server.tool('get_video_transcript', 'Extract clean timestamped transcript, exact first-3-seconds spoken hook, and metadata from a YouTube Short or video URL/ID. Costs 1 credit.', {
        videoUrl: z.string().describe('YouTube Short URL, watch URL, or 11-character video ID'),
        language: z.string().optional().describe('Preferred ISO caption language code (default "en")')
    }, async (args) => {
        const res = await client.getTranscript(args);
        return formatApiResponse(res);
    });
    server.tool('extract_hook_patterns', 'Mine 3-second opening hooks from a competitor channel’s top outliers or specific video URLs, classify psychological hook mechanisms, and generate brand-safe reusable templates with {product} and {pain} placeholders. Costs 2 credits.', {
        channel: z
            .string()
            .optional()
            .describe('Competitor channel handle or URL to auto-mine top outlier hooks'),
        videoUrls: z
            .array(z.string())
            .max(5)
            .optional()
            .describe('Specific YouTube video/Short URLs to extract spoken 3s hooks from'),
        competitorBrands: z
            .array(z.string())
            .optional()
            .describe('Brand terms to strip from generated reusable hook templates')
    }, async (args) => {
        const res = await client.extractHooks(args);
        return formatApiResponse(res);
    });
    server.tool('check_credit_balance', 'Check your remaining ViralRadar API credits, recent usage ledger, and personalized credit top-up links. Costs 0 credits.', {}, async () => {
        const res = await client.getCredits();
        return formatApiResponse(res);
    });
    const transport = new StdioServerTransport();
    await server.connect(transport);
}
