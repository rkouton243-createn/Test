export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  author: string;
  authorAvatar: string;
  uploadedAt: string;
  category: string;
  description?: string;
  earnings?: string;
  embedUrl?: string;
}

export enum ViewMode {
  HOME = 'HOME',
  GRID = 'GRID',
  WATCH = 'WATCH',
  EARN = 'EARN'
}

export interface CreatorStats {
  totalViews: string;
  totalEarnings: string;
  subscribers: string;
  cpm: string;
}

export interface GeminiResponse {
  summary: string;
  tags: string[];
  sentiment: string;
}