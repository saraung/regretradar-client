// components/NarrationBox.tsx

type Props = {
  narration: string;
};

export default function NarrationBox({ narration }: Props) {
  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4">
      <p className="leading-relaxed text-zinc-100">
        {narration}
      </p>
    </div>
  );
}
