import { request } from "@/shared/api";
import type { PriceListDetail, PriceListSummary } from "../model/types";

export const getPriceLists = () =>
  request<PriceListSummary[]>("/api/price-lists");

export const getPriceList = (slug: string) =>
  request<PriceListDetail>(`/api/price-lists/${encodeURIComponent(slug)}`);

export const updatePriceListItemPrice = (id: string, price: number | null) =>
  request<{ id: string; price: number | null }>(
    `/api/price-list-items/${encodeURIComponent(id)}/price`,
    {
      method: "PATCH",
      body: JSON.stringify({ price }),
    },
  );
