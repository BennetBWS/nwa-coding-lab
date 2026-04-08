import type { Client } from "@/lib/types";

interface ClientBriefProps {
  client: Client;
}

export default function ClientBrief({ client }: ClientBriefProps) {
  return (
    <div className="bg-bg border border-line rounded-2xl overflow-hidden">
      {/* Email header */}
      <div className="px-6 py-4 border-b border-line bg-bg2">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
            {client.contactPerson.charAt(0)}
          </div>
          <div>
            <p className="text-text font-semibold text-sm">
              {client.contactPerson}
              <span className="text-muted font-normal ml-2">{client.contactRole}</span>
            </p>
            <p className="text-muted text-xs">{client.companyName}</p>
          </div>
        </div>
        <p className="text-text font-semibold text-sm">
          件名: {client.projectType}のご依頼
        </p>
      </div>

      {/* Email body */}
      <div className="p-6 space-y-6">
        <p className="text-text/90 leading-relaxed">{client.background}</p>

        {/* Requirements */}
        <div>
          <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
            ご要望
          </h4>
          <ul className="space-y-2">
            {client.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full border border-accent text-accent text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-text/80 text-sm">{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Meta grid */}
        <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-line">
          <div>
            <p className="text-[10px] text-muted uppercase tracking-wider mb-1">予算</p>
            <p className="text-text font-bold text-lg">
              ¥{client.budget.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted uppercase tracking-wider mb-1">納期</p>
            <p className="text-text font-bold text-lg">{client.deadline}</p>
          </div>
          <div>
            <p className="text-[10px] text-muted uppercase tracking-wider mb-1">種別</p>
            <p className="text-text font-bold text-sm">{client.projectType}</p>
          </div>
        </div>

        {/* Personality & avoid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
              クライアントの人柄
            </h4>
            <p className="text-text/80 text-sm leading-relaxed">{client.personality}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
              避けてほしいこと
            </h4>
            <div className="flex flex-wrap gap-2">
              {client.mustAvoid.map((item, i) => (
                <span
                  key={i}
                  className="text-xs px-2.5 py-1 rounded-full border border-red-300 text-red-500"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Success metric */}
        <div className="bg-bg2 rounded-xl p-4">
          <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
            成功指標
          </h4>
          <p className="text-text font-medium text-sm">{client.successMetric}</p>
        </div>

        {/* Direction notes */}
        {client.directionNotes && (
          <div className="border-l-2 border-accent pl-4">
            <p className="text-xs text-muted uppercase tracking-wider mb-1">追加メモ</p>
            <p className="text-text/80 text-sm italic leading-relaxed">
              "{client.directionNotes}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
