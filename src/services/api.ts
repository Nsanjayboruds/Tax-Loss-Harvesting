import type { Holding, CapitalGains } from "../types";

const DUMMY_HOLDINGS: Holding[] = [
  {
    id: "1",
    asset: "WBTC",
    amountToSell: null,
    currentPrice: 104385.53,
    averageBuyPrice: 92980.19,
    stcg: { gain: 25310000.00, amount: 2218.81 },
    ltcg: { gain: 0, amount: 0 },
  },
  {
    id: "2",
    asset: "BTC",
    amountToSell: null,
    currentPrice: 104250.00,
    averageBuyPrice: 93072.64,
    stcg: { gain: 13240000.00, amount: 1184.12 },
    ltcg: { gain: 0, amount: 0 },
  },
  {
    id: "3",
    asset: "ETH",
    amountToSell: null,
    currentPrice: 2531.06,
    averageBuyPrice: 3367.78,
    stcg: { gain: -16760000.00, amount: 20028.05 },
    ltcg: { gain: 0, amount: 0 },
  },
  {
    id: "4",
    asset: "SOL",
    amountToSell: null,
    currentPrice: 174.37,
    averageBuyPrice: 192.15,
    stcg: { gain: -360410.00, amount: 20277.78 },
    ltcg: { gain: 0, amount: 0 },
  },
  {
    id: "5",
    asset: "BNB",
    amountToSell: null,
    currentPrice: 665.55,
    averageBuyPrice: 708.72,
    stcg: { gain: -303050.00, amount: 7020.16 },
    ltcg: { gain: 0, amount: 0 },
  },
  {
    id: "6",
    asset: "AAVE",
    amountToSell: null,
    currentPrice: 224.33,
    averageBuyPrice: 321.51,
    stcg: { gain: -254220.00, amount: 2615.93 },
    ltcg: { gain: 0, amount: 0 },
  }
];

const DUMMY_CAPITAL_GAINS: CapitalGains = {
  stcg: {
    profits: 4049.48,
    losses: 32127.03,
  },
  ltcg: {
    profits: 0,
    losses: 0,
  },
  netStcg: -28077.55,
  netLtcg: 0,
  realisedCapitalGains: -28077.55,
};

export const fetchHoldings = async (): Promise<Holding[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(DUMMY_HOLDINGS);
    }, 300);
  });
};

export const fetchCapitalGains = async (): Promise<CapitalGains> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(DUMMY_CAPITAL_GAINS);
    }, 300);
  });
};
