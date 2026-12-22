import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export interface LocalConfig {
  apiKey?: string;
  apiBaseUrl?: string;
  email?: string;
}

const CONFIG_DIR = join(homedir(), '.viralradar');
const CONFIG_FILE = join(CONFIG_DIR, 'config.json');

export function loadLocalConfig(): LocalConfig {
  try {
    if (!existsSync(CONFIG_FILE)) return {};
    return JSON.parse(readFileSync(CONFIG_FILE, 'utf8')) as LocalConfig;
  } catch {
    return {};
  }
}

export function saveLocalConfig(next: LocalConfig): string {
  mkdirSync(CONFIG_DIR, { recursive: true });
  const merged = { ...loadLocalConfig(), ...next };
  writeFileSync(CONFIG_FILE, JSON.stringify(merged, null, 2), 'utf8');
  return CONFIG_FILE;
}

export class ViralRadarClient {
  public readonly baseUrl: string;
  private readonly apiKey?: string;

  constructor(opts?: { apiKey?: string; baseUrl?: string }) {
    const saved = loadLocalConfig();
    this.apiKey = opts?.apiKey ?? process.env.VIRALRADAR_API_KEY ?? saved.apiKey;
    this.baseUrl = (
      opts?.baseUrl ??
      process.env.VIRALRADAR_API_URL ??
      saved.apiBaseUrl ??
      'https://viralradar-cloud-api.viralradar-cloud-api.workers.dev'
    ).replace(/\/+$/, '');
  }

  async signupFreeKey(email: string): Promise<Record<string, any>> {
    const res = await fetch(`${this.baseUrl}/v1/keys/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return (await res.json()) as Record<string, any>;
  }

  async getCredits(): Promise<Record<string, any>> {
    return this.authedRequest('GET', '/v1/credits');
  }

  async spyOutliers(params: {
    channel: string;
    tab?: 'shorts' | 'videos';
    limit?: number;
    minOutlierMultiplier?: number;
  }): Promise<Record<string, any>> {
    return this.authedRequest('POST', '/v1/spy-outliers', params);
  }

  async getTranscript(params: {
    videoUrl: string;
    language?: string;
  }): Promise<Record<string, any>> {
    return this.authedRequest('POST', '/v1/transcript', params);
  }

  async extractHooks(params: {
    channel?: string;
    videoUrls?: string[];
    competitorBrands?: string[];
  }): Promise<Record<string, any>> {
    return this.authedRequest('POST', '/v1/extract-hooks', params);
  }

  private async authedRequest(
    method: 'GET' | 'POST',
    path: string,
    body?: unknown
  ): Promise<Record<string, any>> {
    if (!this.apiKey) {
      return {
        ok: false,
        error: 'MISSING_API_KEY',
        message:
          'No VIRALRADAR_API_KEY configured. Run `npx viralradar-mcp auth <your-email>` in terminal to claim 30 free credits instantly, or set VIRALRADAR_API_KEY in your MCP server env.'
      };
    }

    const res = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : undefined
    });

    return (await res.json()) as Record<string, any>;
  }
}
