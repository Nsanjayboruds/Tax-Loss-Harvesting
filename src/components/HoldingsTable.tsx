import { useState, useMemo } from "react";
import type { Holding } from "../types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Checkbox } from "./ui/checkbox";
import { clsx } from "clsx";
import { formatCurrencyShort, formatCurrencyFull } from "../lib/utils";
import { ChevronUp, ChevronDown } from "lucide-react";

interface HoldingsTableProps {
  holdings: Holding[];
  selectedHoldings: Set<string>;
  onToggleSelection: (id: string) => void;
  onToggleAll: () => void;
}

const ASSET_NAMES: Record<string, string> = {
  "WBTC": "Wrapped Bitcoin",
  "BTC": "Bitcoin",
  "ETH": "Ethereum",
  "SOL": "Solana",
  "BNB": "BNB",
  "AAVE": "Aave"
};

export function HoldingsTable({ holdings, selectedHoldings, onToggleSelection, onToggleAll }: HoldingsTableProps) {
  const [showAll, setShowAll] = useState(false);
  const [sortField, setSortField] = useState<"stcg" | "ltcg" | null>("stcg");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const allSelected = holdings.length > 0 && selectedHoldings.size === holdings.length;
  const indeterminate = selectedHoldings.size > 0 && selectedHoldings.size < holdings.length;

  const toggleSort = (field: "stcg" | "ltcg") => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const sortedHoldings = useMemo(() => {
    if (!sortField) return holdings;
    return [...holdings].sort((a, b) => {
      const aVal = a[sortField].gain;
      const bVal = b[sortField].gain;
      return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
    });
  }, [holdings, sortField, sortOrder]);

  const displayHoldings = showAll ? sortedHoldings : sortedHoldings.slice(0, 4);
  
  const formatGain = (gain: number, amount: number, asset: string) => {
    const isPositive = gain > 0;
    const isNegative = gain < 0;
    
    return (
      <div className="flex flex-col items-center justify-center relative group">
        <div 
          className={clsx(
            "font-semibold text-[15px] cursor-help", 
            isPositive ? "text-green-500" : isNegative ? "text-red-500" : "text-white/60"
          )}
          title={formatCurrencyFull(gain)}
        >
          {formatCurrencyShort(gain)}
        </div>
        <span className="text-[11px] text-white/40 mt-0.5">{amount.toLocaleString()} {asset}</span>
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden pb-2">
      <Table>
        <TableHeader className="bg-[#161b22]">
          <TableRow className="border-b border-white/10 hover:bg-transparent border-none">
            <TableHead className="w-[50px] py-4">
              <div className="flex items-center justify-center relative">
                <Checkbox 
                  checked={allSelected} 
                  onCheckedChange={onToggleAll} 
                  aria-label="Select all"
                  className={clsx(
                    "border-white/30 rounded flex items-center justify-center",
                    selectedHoldings.size > 0 ? "bg-blue-600 border-blue-600" : ""
                  )}
                />
                {indeterminate && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-2.5 h-0.5 bg-white rounded-full"></div>
                  </div>
                )}
              </div>
            </TableHead>
            <TableHead className="text-white py-4 font-semibold">Asset</TableHead>
            <TableHead className="text-center text-white py-4 font-semibold">
              <div className="flex flex-col items-center">
                <span>Holdings</span>
                <span className="text-[10px] font-normal opacity-50 mt-0.5">Avg Buy Price</span>
              </div>
            </TableHead>
            <TableHead className="text-center text-white py-4 font-semibold">Current Price</TableHead>
            <TableHead 
              className="text-center text-white py-4 font-semibold cursor-pointer hover:text-white group select-none"
              onClick={() => toggleSort("stcg")}
            >
              <div className="flex items-center justify-center gap-1">
                <span className={clsx("transition-colors", sortField === "stcg" ? "text-white" : "text-white/60 group-hover:text-white/80")}>
                  {sortField === "stcg" && sortOrder === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </span>
                Short-Term
              </div>
            </TableHead>
            <TableHead 
              className="text-center text-white py-4 font-semibold cursor-pointer hover:text-white group select-none"
              onClick={() => toggleSort("ltcg")}
            >
              <div className="flex items-center justify-center gap-1">
                <span className={clsx("transition-colors", sortField === "ltcg" ? "text-white" : "text-white/60 group-hover:text-white/80")}>
                  {sortField === "ltcg" && sortOrder === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </span>
                Long-Term
              </div>
            </TableHead>
            <TableHead className="text-right text-white py-4 font-semibold pr-8">Amount to Sell</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayHoldings.map((holding) => {
            const isSelected = selectedHoldings.has(holding.id);
            const totalAmount = holding.stcg.amount + holding.ltcg.amount;
            const amountToSellStr = isSelected 
              ? `${totalAmount.toLocaleString()} ${holding.asset}`
              : "-";

            return (
              <TableRow 
                key={holding.id} 
                className={clsx(
                  "border-b border-white/5 transition-colors cursor-pointer border-none",
                  isSelected ? "bg-[#1e293b]/60" : "hover:bg-white/5"
                )}
                onClick={() => onToggleSelection(holding.id)}
              >
                <TableCell onClick={(e: React.MouseEvent) => e.stopPropagation()} className="py-5">
                  <div className="flex justify-center">
                    <Checkbox 
                      checked={isSelected} 
                      onCheckedChange={() => onToggleSelection(holding.id)} 
                      aria-label={`Select ${holding.asset}`}
                      className="border-white/30 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 rounded"
                    />
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-white/90 py-5 text-[15px] flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0 shadow-sm border border-white/5">
                     <span className="text-[10px] font-bold">{holding.asset.charAt(0)}</span>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span>{ASSET_NAMES[holding.asset] || holding.asset}</span>
                    <span className="text-[11px] font-normal text-white/40 mt-0.5">{holding.asset}</span>
                  </div>
                </TableCell>
                <TableCell className="text-center py-5">
                  <div className="flex flex-col items-center leading-tight">
                    <span className="text-white/90 font-medium text-[15px]">{totalAmount.toLocaleString()} {holding.asset}</span>
                    <span className="text-white/40 text-[11px] mt-0.5" title={formatCurrencyFull(holding.averageBuyPrice)}>
                      ${holding.averageBuyPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/{holding.asset}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-center text-white/90 font-medium py-5 text-[15px]">
                  <span title={formatCurrencyFull(holding.currentPrice)} className="cursor-help">
                    {formatCurrencyShort(holding.currentPrice)}
                  </span>
                </TableCell>
                <TableCell className="text-center py-5">
                  {formatGain(holding.stcg.gain, holding.stcg.amount, holding.asset)}
                </TableCell>
                <TableCell className="text-center py-5">
                  {formatGain(holding.ltcg.gain, holding.ltcg.amount, holding.asset)}
                </TableCell>
                <TableCell className="text-right text-white/90 font-medium py-5 pr-8 text-[15px]">
                  {amountToSellStr}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      
      {!showAll && holdings.length > 4 && (
        <div className="px-6 py-2">
          <button 
            className="text-blue-500 font-medium text-sm hover:underline"
            onClick={() => setShowAll(true)}
          >
            View All
          </button>
        </div>
      )}
    </div>
  );
}
