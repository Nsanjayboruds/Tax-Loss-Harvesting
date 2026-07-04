import type { CapitalGains } from "../types";
import { Card, CardContent } from "./ui/card";
import { clsx } from "clsx";
import { formatCurrencyShort, formatCurrencyFull } from "../lib/utils";

interface SummaryCardProps {
  title: string;
  data: CapitalGains;
  savings?: number;
  isAfterHarvesting?: boolean;
}

export function SummaryCard({ title, data, savings, isAfterHarvesting }: SummaryCardProps) {
  const formatCardValue = (val: number) => {
    return formatCurrencyFull(val);
  };

  return (
    <Card className={clsx("border-none text-white overflow-hidden rounded-xl", isAfterHarvesting ? "bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.2)]" : "bg-[#161b22]")}>
      <CardContent className="p-6">
        <h3 className="text-[22px] font-bold mb-6">{title}</h3>

        <div className="grid grid-cols-[1fr_auto_auto] gap-x-12 gap-y-5 border-b border-white/10 pb-6 mb-6">
          <div></div>
          <div className="text-center text-[15px] font-medium text-white/90">Short-term</div>
          <div className="text-center text-[15px] font-medium text-white/90">Long-term</div>

          <div className="text-[15px] font-medium text-white/90">Profits</div>
          <div className="text-center font-medium text-[15px]">{formatCardValue(data.stcg.profits)}</div>
          <div className="text-center font-medium text-[15px]">{formatCardValue(data.ltcg.profits)}</div>

          <div className="text-[15px] font-medium text-white/90">Losses</div>
          <div className={clsx("text-center font-medium text-[15px] transition-colors", isAfterHarvesting && savings !== undefined && savings > 0 ? "text-white drop-shadow-md" : "")}>
            {isAfterHarvesting && savings !== undefined && savings > 0 ? formatCurrencyShort(data.stcg.losses) : formatCardValue(data.stcg.losses)}
          </div>
          <div className="text-center font-medium text-[15px]">{formatCardValue(data.ltcg.losses)}</div>

          <div className="text-[15px] font-medium text-white/70">Net Capital Gains</div>
          <div className="text-center font-medium text-white/70 text-[15px]">{formatCardValue(data.netStcg)}</div>
          <div className="text-center font-medium text-white/70 text-[15px]">{formatCardValue(data.netLtcg)}</div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-[22px] font-bold">
            {isAfterHarvesting ? "Effective Capital Gains:" : "Realised Capital Gains:"}
          </span>
          <span className="text-[28px] font-bold">{isAfterHarvesting && savings !== undefined && savings > 0 ? formatCurrencyShort(data.realisedCapitalGains) : formatCardValue(data.realisedCapitalGains)}</span>
        </div>

        {isAfterHarvesting && savings !== undefined && savings > 0 && (
          <div className="mt-3 text-[15px] font-medium">
            🎉 Your taxable capital gains are reduced by: <span className="font-semibold">{formatCurrencyShort(savings).replace("$", "")}M</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
