import { Card } from "@/components/ui/card";
import { copy } from "@/lib/i18n";

export function AIAnalysisCard() {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{copy.ai.analysis}</h3>
        <span className="rounded-full bg-amber-50 px-2 py-1 text-xs text-accent">confidence required</span>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {[copy.ai.verdict, copy.ai.strengths, copy.ai.weaknesses, copy.ai.risks, copy.ai.cost, copy.ai.questions].map((title) => (
          <div key={title} className="rounded-md border border-line p-3">
            <p className="text-sm font-medium">{title}</p>
            <p className="mt-1 text-sm text-muted">Structured JSON card output appears here after analysis.</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
