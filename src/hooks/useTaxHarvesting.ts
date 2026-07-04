import { useState, useEffect, useMemo } from 'react';
import type { Holding, CapitalGains } from '../types';
import { fetchHoldings, fetchCapitalGains } from '../services/api';

export const useTaxHarvesting = () => {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [baseCapitalGains, setBaseCapitalGains] = useState<CapitalGains | null>(null);
  const [selectedHoldings, setSelectedHoldings] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [holdingsData, gainsData] = await Promise.all([
          fetchHoldings(),
          fetchCapitalGains(),
        ]);
        setHoldings(holdingsData);
        setBaseCapitalGains(gainsData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const toggleSelection = (id: string) => {
    const newSelected = new Set(selectedHoldings);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedHoldings(newSelected);
  };

  const toggleAll = () => {
    if (selectedHoldings.size === holdings.length) {
      setSelectedHoldings(new Set());
    } else {
      setSelectedHoldings(new Set(holdings.map((h) => h.id)));
    }
  };

  const currentCapitalGains = useMemo(() => {
    if (!baseCapitalGains) return null;

    let newStcgProfits = baseCapitalGains.stcg.profits;
    let newStcgLosses = baseCapitalGains.stcg.losses;
    let newLtcgProfits = baseCapitalGains.ltcg.profits;
    let newLtcgLosses = baseCapitalGains.ltcg.losses;

    selectedHoldings.forEach((id) => {
      const holding = holdings.find((h) => h.id === id);
      if (holding) {
        if (holding.stcg.gain > 0) {
          newStcgProfits += holding.stcg.gain;
        } else {
          newStcgLosses += Math.abs(holding.stcg.gain);
        }

        if (holding.ltcg.gain > 0) {
          newLtcgProfits += holding.ltcg.gain;
        } else {
          newLtcgLosses += Math.abs(holding.ltcg.gain);
        }
      }
    });

    const netStcg = newStcgProfits - newStcgLosses;
    const netLtcg = newLtcgProfits - newLtcgLosses;
    const realisedCapitalGains = netStcg + netLtcg;

    return {
      stcg: { profits: newStcgProfits, losses: newStcgLosses },
      ltcg: { profits: newLtcgProfits, losses: newLtcgLosses },
      netStcg,
      netLtcg,
      realisedCapitalGains,
    };
  }, [baseCapitalGains, holdings, selectedHoldings]);

  const savings = useMemo(() => {
    if (!baseCapitalGains || !currentCapitalGains) return 0;
    return baseCapitalGains.realisedCapitalGains - currentCapitalGains.realisedCapitalGains;
  }, [baseCapitalGains, currentCapitalGains]);

  return {
    holdings,
    baseCapitalGains,
    currentCapitalGains,
    selectedHoldings,
    isLoading,
    toggleSelection,
    toggleAll,
    savings,
  };
};
