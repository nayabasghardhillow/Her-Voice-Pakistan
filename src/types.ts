export interface Law {
  id: string;
  title: string;
  level: "National" | "Provincial";
  province?: string;
  description: string;
  keyPoints: string[];
}

export interface Helpline {
  id: string;
  name: string;
  number: string;
  description: string;
  type: "Government" | "NGO" | "Emergency";
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "counselor";
  timestamp: string;
}
