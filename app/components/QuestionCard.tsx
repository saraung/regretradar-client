// components/QuestionCard.tsx

type Props = {
  question: string;
  options: string[];
  onChange: (value: string) => void;
};

export default function QuestionCard({
  question,
  options,
  onChange,
}: Props) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
      <p className="font-medium mb-3">{question}</p>
      <div className="flex flex-col gap-2">
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={question}
              value={opt}
              onChange={() => onChange(opt)}
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}
