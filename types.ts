export interface StateCoords {
  x: number;
  y: number;
}

export interface StateData {
  coords: StateCoords;
  concerns: string[];
  aqi: number;
  temp: number;
  humidity: number;
  co2: number;
  precipitation: number;
  trees: number; // Trees per 400 sq km
}

export interface IndianStatesData {
  [key: string]: StateData;
}

export interface User {
  username: string;
  type: 'user' | 'admin';
  state?: string; // Only for regular users
  adminId?: string; // Only for admins
}

export interface AIAnalysisResult {
  riskScore: number;
  safetyStatus: 'Safe' | 'Moderate' | 'Hazardous';
  immediateActions: string[];
  longTermStrategy: string[];
  blockAnalysis: string;
}

export interface Comment {
  id: number;
  user: string;
  text: string;
  likes: number;
  timestamp: string;
  state?: string;
  featured?: boolean;
}