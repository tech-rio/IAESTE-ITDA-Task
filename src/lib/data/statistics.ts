export interface ExchangeStatRow {
  year: string;
  outgoing: number;
  incoming: number;
  total: number;
}

export const EXCHANGE_TOTALS = {
  outgoing: 91,
  incoming: 129,
  total: 220,
} as const;

export const EXCHANGE_HISTORY: ExchangeStatRow[] = [
  { year: "2013-14", outgoing: 2, incoming: 0, total: 2 },
  { year: "2014-15", outgoing: 9, incoming: 11, total: 20 },
  { year: "2015-16", outgoing: 2, incoming: 8, total: 10 },
  { year: "2016-17", outgoing: 15, incoming: 24, total: 39 },
  { year: "2017-18", outgoing: 17, incoming: 28, total: 45 },
  { year: "2018-19", outgoing: 12, incoming: 21, total: 33 },
  { year: "2019-20", outgoing: 1, incoming: 3, total: 4 },
  { year: "2020-21", outgoing: 2, incoming: 2, total: 4 },
  { year: "2021-22", outgoing: 6, incoming: 2, total: 8 },
  { year: "2022-23", outgoing: 4, incoming: 1, total: 5 },
  { year: "2023-24", outgoing: 8, incoming: 9, total: 17 },
  { year: "2024-25", outgoing: 13, incoming: 20, total: 33 },
];
