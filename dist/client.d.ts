export interface LocalConfig {
    apiKey?: string;
    apiBaseUrl?: string;
    email?: string;
}
export declare function loadLocalConfig(): LocalConfig;
export declare function saveLocalConfig(next: LocalConfig): string;
export declare class ViralRadarClient {
    readonly baseUrl: string;
    private readonly apiKey?;
    constructor(opts?: {
        apiKey?: string;
        baseUrl?: string;
    });
    signupFreeKey(email: string): Promise<Record<string, any>>;
    getCredits(): Promise<Record<string, any>>;
    spyOutliers(params: {
        channel: string;
        tab?: 'shorts' | 'videos';
        limit?: number;
        minOutlierMultiplier?: number;
    }): Promise<Record<string, any>>;
    getTranscript(params: {
        videoUrl: string;
        language?: string;
    }): Promise<Record<string, any>>;
    extractHooks(params: {
        channel?: string;
        videoUrls?: string[];
        competitorBrands?: string[];
    }): Promise<Record<string, any>>;
    private authedRequest;
}
