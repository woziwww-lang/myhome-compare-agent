import { Card } from "@/components/ui/card";

export function ComparisonTable() {
  return (
    <Card>
      <h3 className="font-semibold">Weighted score table</h3>
      <div className="mt-4 overflow-hidden rounded-md border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-canvas text-muted">
            <tr><th className="p-3">Property</th><th>Price</th><th>Commute</th><th>Risk</th><th>Total</th></tr>
          </thead>
          <tbody>
            <tr className="border-t border-line"><td className="p-3">Draft property</td><td>--</td><td>--</td><td>--</td><td>--</td></tr>
          </tbody>
        </table>
      </div>
    </Card>
  );
}
