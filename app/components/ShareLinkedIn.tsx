export default function ShareLinkedIn({
  score,
  verdict,
}: {
  score: number;
  verdict: string;
}) {
  const text = encodeURIComponent(
    `I just ran a project through RegretRadar 🚨

Regret score: ${score}
Verdict: ${verdict}

Would you have chosen the same stack?`
  );

  const url = encodeURIComponent("https://regretradar.vercel.app");

  return (
    <a
      href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}&summary=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] hover:bg-[#004182] transition px-5 py-2 font-semibold shadow-lg"
    >
      Share on LinkedIn
    </a>
  );
}
