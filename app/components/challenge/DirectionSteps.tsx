import type { DirectionStep } from "@/lib/types";

interface DirectionStepsProps {
  steps: DirectionStep[];
}

export default function DirectionSteps({ steps }: DirectionStepsProps) {
  return (
    <div className="space-y-0">
      {steps.map((step, i) => (
        <div
          key={i}
          className="grid grid-cols-[60px_1fr] md:grid-cols-[80px_1fr] gap-6 py-8 border-b border-white/10 last:border-b-0"
        >
          <div>
            <span className="text-4xl md:text-5xl font-bold tracking-tighter-apple text-white/20">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h4 className="text-white font-bold text-lg">{step.title}</h4>
              <span className="text-xs px-2 py-0.5 rounded-full border border-white/20 text-white/60">
                {step.duration}
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-3">
              {step.description}
            </p>
            <p className="text-xs text-white/40">
              成果物: <span className="text-accent">{step.deliverable}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
