// lib/constants.ts

export const QUESTIONS = [
  {
    key: "projectType",
    question: "What was this project for?",
    options: ["Learning", "College", "Production"],
  },
  {
    key: "duration",
    question: "How long did it last?",
    options: ["Few days", "Few weeks", "Months+"],
  },
  {
    key: "frontend",
    question: "Frontend used?",
    options: ["None", "React", "Next.js"],
  },
  {
    key: "backend",
    question: "Backend choice?",
    options: ["None", "Simple (Flask/Express)", "Heavy (Spring/Django)"],
  },
  {
    key: "database",
    question: "Database used?",
    options: ["None", "SQLite", "Postgres/MySQL"],
  },
  {
    key: "realUsers",
    question: "Did real users use it?",
    options: ["Yes", "No"],
  },
  {
    key: "painLevel",
    question: "Development pain level?",
    options: ["Low", "Medium", "High"],
  },
  {
    key: "wouldReuse",
    question: "Would you reuse this stack?",
    options: ["Yes", "No"],
  },
  {
    key: "decisionBasis",
    question: "Why did you choose this stack?",
    options: ["Clear need", "Recommendation", "Hype"],
  },
];
