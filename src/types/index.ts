export type DiseaseSeverity = 'Low' | 'Medium' | 'High';

export interface Disease {
  name: string;
  confidence: number;
  severity: DiseaseSeverity;
  description?: string;
}

export interface ScanHistoryEntry {
  id: string;
  timestamp: number;
  image: string; // Base64
  diagnosis: Disease;
  treatment: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export type ReminderType = 'watering' | 'treatment';

export interface Reminder {
  id: string;
  title: string;
  time: number; // Unix timestamp
  type: ReminderType;
  active: boolean;
}

