// components/ResultCard.tsx

import { RegretResult } from "@/lib/types";

type Props = {
  result: RegretResult;
};

export default function ResultCard({ result }: Props) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <h2 className="text-xl font-bold mb-2">
        Score: {result.score} — {result.verdict}
      </h2>

      <div className="mt-3">
        <p className="font-semibold">Positives</p>
        <ul className="list-disc list-inside text-zinc-300">
          {result.positives.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>

      <div className="mt-3">
        <p className="font-semibold">Negatives</p>
        <ul className="list-disc list-inside text-zinc-300">
          {result.negatives.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
