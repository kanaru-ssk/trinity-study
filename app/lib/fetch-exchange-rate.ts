import { z } from "zod";

// Frankfurter API から指定日のドル円レートをフェッチ（その日のデータがなければ直近14日以内のレートが返る）
export const fetchExchangeRate = async (date: string): Promise<number | null> => {
  const endpoint = "https://api.frankfurter.dev/v2";

  const res = await fetch(`${endpoint}/rate/USD/JPY?date=${date}`);
  if (!res.ok) {
    console.error(`${res.status}: ${res.statusText}`);
    return null;
  }

  const parsed = exchangeRateResponseSchema.safeParse(await res.json());
  if (!parsed.success) {
    console.error(parsed.error);
    return null;
  }

  return parsed.data.rate;
};

const exchangeRateResponseSchema = z.object({
  date: z.string(),
  base: z.literal("USD"),
  quote: z.literal("JPY"),
  rate: z.number(),
});
