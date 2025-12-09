export interface SignSpeakResponse {
  gesture: string;
  meaning: string;
  speak_text: string;
}

export interface HistoryItem extends SignSpeakResponse {
  id: string;
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
