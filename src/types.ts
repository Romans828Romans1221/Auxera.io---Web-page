export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface WaitlistRegistration {
  email: string;
  role: string;
  agency?: string;
}

export interface HazardData {
  address: string;
  latitude: number;
  longitude: number;
  elevation: number;
  floodZone: string;
  bfe: number; // Base Flood Elevation
  riskScore: number; // 0-100 scale
  coastalRisk: "Low" | "Medium" | "High";
  socialVulnerability: number; // SVI index 0-1
}

export interface BcaParameters {
  projectCost: number;
  annualAvoidedDamage: number;
  projectLifeYears: number;
  discountRate: number; // e.g. 0.07 (7%)
}

export interface AgentInfo {
  id: string;
  name: string;
  glyph: string;
  role: string;
  description: string;
  sampleAction: string;
}
