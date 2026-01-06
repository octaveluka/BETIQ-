export interface Match { id: string; homeTeam: string; awayTeam: string; league: string; odds: { home: number; draw: number; away: number; }; }
export interface MarketAnalysis { exactScore?: string; confidence: number; suggestedWinner?: string; conclusion: string; }
export type UserTier = 'free' | 'vip';