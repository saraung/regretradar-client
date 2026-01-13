// lib/types.ts

export type RegretInput = {
  projectType: string;
  duration: string;
  frontend: string;   // ✅ REQUIRED
  backend: string;
  database: string;
  realUsers: string;
  painLevel: string;
  wouldReuse: string;
  decisionBasis: string;
};

export type RegretResult = {
  score: number;
  verdict: string;
  positives: string[];
  negatives: string[];
};

export type NarrationResponse = {
  narration: string;
};
