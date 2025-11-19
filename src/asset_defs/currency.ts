import type { BiomesId } from "../ids";

export function integralCurrencyAmount(id: BiomesId, amount: number): bigint {
  return BigInt(Math.floor(amount));
}
