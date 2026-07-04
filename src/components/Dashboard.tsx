import { useState } from "react";
import { useTaxHarvesting } from "../hooks/useTaxHarvesting";
import { SummaryCard } from "./SummaryCard";
import { HoldingsTable } from "./HoldingsTable";
import { RefreshCcw, Info, ChevronDown, ChevronUp } from "lucide-react";
import { clsx } from "clsx";

export function Dashboard() {
  const {
    holdings,
    baseCapitalGains,
    currentCapitalGains,
    selectedHoldings,
    isLoading,
    toggleSelection,
    toggleAll,
    savings,
  } = useTaxHarvesting();

  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);

  if (isLoading || !baseCapitalGains || !currentCapitalGains) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#010409]">
        <RefreshCcw className="animate-spin text-blue-500 w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#010409] text-white p-6 md:p-12 font-sans selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex items-center gap-3 relative">
          <h1 className="text-3xl font-bold">Tax Optimisation</h1>
          <div className="relative">
            <button 
              className="text-blue-500 hover:underline text-sm font-medium mt-1 cursor-pointer"
              onMouseEnter={() => setIsTooltipOpen(true)}
              onMouseLeave={() => setIsTooltipOpen(false)}
            >
              How it works?
            </button>
            {isTooltipOpen && (
              <div className="absolute top-full left-0 mt-2 w-80 bg-white text-black p-4 rounded-xl shadow-lg z-50 text-xs shadow-white/10">
                <ul className="list-disc pl-4 space-y-1 mb-3 text-gray-800">
                  <li>See your capital gains for FY 2024-25 in the left card</li>
                  <li>Check boxes for assets you plan on selling to reduce your tax liability</li>
                  <li>Instantly see your updated tax liability in the right card</li>
                </ul>
                <p className="font-semibold text-gray-900"><span className="font-bold">Pro tip:</span> Experiment with different combinations of your holdings to optimize your tax liability</p>
              </div>
            )}
          </div>
        </header>

        <div className={clsx(
            "border rounded-xl overflow-hidden transition-colors",
            isDisclaimerOpen ? "bg-[#0d1527] border-blue-900/50" : "bg-[#161b22] border-white/10"
          )}>
          <div 
            className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
            onClick={() => setIsDisclaimerOpen(!isDisclaimerOpen)}
          >
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-400" />
              <span className="font-medium text-[15px]">Important Notes And Disclaimers</span>
            </div>
            {isDisclaimerOpen ? <ChevronUp className="w-5 h-5 text-white/50" /> : <ChevronDown className="w-5 h-5 text-white/50" />}
          </div>
          
          {isDisclaimerOpen && (
            <div className="px-5 pb-5 text-sm text-white/80 space-y-3 pt-1 border-t border-blue-900/30">
              <p><span className="font-bold text-white">Price Source Disclaimer:</span> Please note that the current price of your coins may differ from the prices listed on specific exchanges. This is because we use <strong>CoinGecko</strong> as our default price source for certain exchanges, rather than fetching prices directly from the exchange.</p>
              <p><span className="font-bold text-white">Country-specific Availability:</span> Tax loss harvesting may <strong>not be supported in all countries</strong>. We strongly recommend consulting with your local tax advisor or accountant before performing any related actions on your exchange.</p>
              <p><span className="font-bold text-white">Utilization of Losses:</span> Tax loss harvesting typically allows you to offset capital gains. However, if you have <strong>zero or no applicable crypto capital gains</strong>, the usability of these harvested losses may be limited. Kindly confirm with your tax advisor how such losses can be applied in your situation.</p>
            </div>
          )}
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SummaryCard 
            title="Pre Harvesting" 
            data={baseCapitalGains} 
          />
          <SummaryCard 
            title="After Harvesting" 
            data={currentCapitalGains}
            savings={savings}
            isAfterHarvesting={true}
          />
        </section>

        <section className="space-y-4 pt-2">
          <h2 className="text-xl font-bold">Holdings</h2>
          <HoldingsTable 
            holdings={holdings}
            selectedHoldings={selectedHoldings}
            onToggleSelection={toggleSelection}
            onToggleAll={toggleAll}
          />
        </section>
      </div>
    </div>
  );
}
