import csv from "../../../data/chart.csv?raw";
import { defineHandler } from "../../factory.ts";
import { formatDate } from "../../../lib/date.ts";
import { makeSimulation } from "../../../lib/make-simulation.ts";
import { parseCsvToCart } from "../../../lib/parse-csv-to-cart.ts";
import { HomePage } from "../../views/pages/home.tsx";

const withdrawalRates = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const homeHandler = defineHandler(() => {
  const parsed = parseCsvToCart(csv);
  if (!parsed.ok) throw new Error(parsed.error);
  const chart = parsed.data;

  const { simulationMeta, simulationResults } = makeSimulation(chart, withdrawalRates);

  return (
    <HomePage
      currentMonth={formatDate(new Date(), "YYYY年M月")}
      chart={chart}
      withdrawalRates={withdrawalRates}
      simulationMeta={simulationMeta}
      simulationResults={simulationResults}
      firstDataDate={formatDate(new Date(chart[0]!.date), "YYYY/MM/DD")}
      lastDataDate={formatDate(new Date(chart.at(-1)!.date), "YYYY/MM/DD")}
    />
  );
});
