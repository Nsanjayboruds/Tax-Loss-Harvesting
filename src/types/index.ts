export interface Holding {
  id: string;
  asset: string;
  amountToSell: number | null; // null if not selected, otherwise quantity
  currentPrice: number;
  averageBuyPrice: number;
  stcg: {
    gain: number;
    amount: number;
  };
  ltcg: {
    gain: number;
    amount: number;
  };
}

export interface CapitalGains {
  stcg: {
    profits: number;
    losses: number;
  };
  ltcg: {
    profits: number;
    losses: number;
  };
  netStcg: number;
  netLtcg: number;
  realisedCapitalGains: number;
}
