import { z } from "zod";

// Frankfurter API から指定日のドル円レートをフェッチ（休日は直前の営業日のレートが返る）
export const fetchExchangeRate = async (date: string): Promise<number | null> => {
  const endpoint = "https://api.frankfurter.dev/v1";

  const res = await fetch(`${endpoint}/${date}?base=USD&symbols=JPY`);
  if (!res.ok) {
    console.error(`${res.status}: ${res.statusText}`);
    return null;
  }

  const parsed = exchangeRatesResponseSchema.safeParse(await res.json());
  if (!parsed.success) {
    console.error(parsed.error);
    return null;
  }

  return parsed.data.rates.JPY;
};

const exchangeRatesResponseSchema = z.object({
  base: z.literal("USD"),
  date: z.string(),
  rates: z.object({
    JPY: z.number(),
  }),
});
