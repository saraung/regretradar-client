// lib/api.ts

import { RegretInput, RegretResult, NarrationResponse } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!;

function normalizePayload(input: RegretInput) {
  return {
    project_type: input.projectType.toLowerCase(),

    duration:
      input.duration === "Few days"
        ? "lt_1_month"
        : input.duration === "Few weeks"
        ? "3_to_6_months"
        : "gt_6_months",

    frontend:
      input.frontend === "React"
        ? "react"
        : input.frontend === "Next.js"
        ? "nextjs"
        : "none",

    backend:
      input.backend === "Heavy (Spring/Django)"
        ? "spring"
        : input.backend === "Simple (Flask/Express)"
        ? "flask"
        : "none",

    database:
      input.database === "Postgres/MySQL"
        ? "postgres"
        : input.database === "SQLite"
        ? "sqlite"
        : "none",

    users: input.realUsers === "Yes" ? "real_users" : "never_launched",

    pain:
      input.painLevel === "Low"
        ? "low"
        : input.painLevel === "Medium"
        ? "medium"
        : input.painLevel === "High"
        ? "high"
        : "none",

    choose_again: input.wouldReuse === "Yes" ? "yes" : "no",

    reason:
      input.decisionBasis === "Hype"
        ? "tutorial_hype"
        : "evaluated_properly",
  };
}

export async function calculateRegret(
  payload: RegretInput
): Promise<RegretResult> {
  const res = await fetch(`${BASE_URL}/api/v1/calculate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(normalizePayload(payload)),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("❌ Backend validation error:", errorText);
    throw new Error("Failed to calculate regret");
  }

  return res.json();
}

export async function getNarration(
  result: RegretResult
): Promise<NarrationResponse> {
  const res = await fetch(`${BASE_URL}/api/v1/narrate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(result),
  });

  if (!res.ok) {
    throw new Error("Failed to get narration");
  }

  return res.json();
}
