export interface Quote {
  content: string;
  author: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export type PeriodOfDay = 'morning' | 'afternoon' | 'evening' | 'night';
