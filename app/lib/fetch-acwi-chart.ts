import z from "zod";
import type { ChartData } from "../schemas/chart.ts";

// MSCI API から最新のACWIチャートデータをフェッチ（新しいデータがなければ空配列を返す）
export const fetchAcwiChart = async (
  lastDataDate: Date,
): Promise<Omit<ChartData, "priceJpy" | "jpyPerUsd">[]> => {
  const cloneLastDataDate = new Date(lastDataDate);
  cloneLastDataDate.setUTCDate(cloneLastDataDate.getUTCDate() + 1);
  const lastDataDateStr = toNoBreakStr(cloneLastDataDate);
  // 未来の日付を指定すると MSCI API がエラーを返すため、今日までを指定
  const todayStr = toNoBreakStr(new Date());
  if (lastDataDateStr > todayStr) return [];

  const endpoint = "https://app2.msci.com/products/service/index/indexmaster/getLevelDataForGraph";
  const currencySymbol = "currency_symbol=USD";
  const indexVariant = "index_variant=STRD";
  const startDate = `start_date=${lastDataDateStr}`;
  const endDate = `end_date=${todayStr}`;
  const dataFrequency = "data_frequency=END_OF_MONTH";
  const indexCodes = "index_codes=892400";

  const res = await fetch(
    `${endpoint}?${currencySymbol}&${indexVariant}&${startDate}&${endDate}&${dataFrequency}&${indexCodes}`,
  );
  if (!res.ok) {
    throw new Error(`MSCI API: ${res.status} ${res.statusText}`);
  }

  // エラー時もステータスコードは200で、本文に error_message が入る
  const json = await res.json();
  const parsed = msciResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new Error(`MSCI API: ${JSON.stringify(json)}`, { cause: parsed.error });
  }

  return parsed.data.indexes.INDEX_LEVELS.map((level) => {
    const date = format(level.calc_date);
    return {
      date,
      priceUsd: level.level_eod,
    };
  });
};

const msciResponseSchema = z.object({
  msci_index_code: z.string(),
  index_variant_type: z.string(),
  ISO_currency_symbol: z.string(),
  indexes: z.object({
    INDEX_LEVELS: z.array(
      z.object({
        level_eod: z.number(),
        calc_date: z.number(),
      }),
    ),
  }),
});

// 2023-11-05 -> "20231105"（UTC）
const toNoBreakStr = (date: Date) => {
  const year = String(date.getUTCFullYear());
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");

  return `${year}${month}${day}`;
};

// 20231105 -> "2023-11-05"
const format = (dateNumber: number) => {
  const noBreakStr = String(dateNumber);
  const year = noBreakStr.slice(0, 4);
  const month = noBreakStr.slice(4, 6);
  const day = noBreakStr.slice(6);
  return `${year}-${month}-${day}`;
};
