interface SubmissionGuideProps {
  method: string;
  format: string[];
}

export default function SubmissionGuide({ method, format }: SubmissionGuideProps) {
  return (
    <div className="bg-bg2 border border-line rounded-2xl p-6 md:p-8">
      <p className="text-text font-semibold text-sm mb-4">{method}</p>
      <ol className="space-y-3">
        {format.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              {i + 1}
            </span>
            <span className="text-muted text-sm leading-relaxed">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
