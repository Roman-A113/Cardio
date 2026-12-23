import { request } from "@/shared/api";
import type { PriceListDetail, PriceListSummary } from "../model/types";

export const getPriceLists = () =>
  request<PriceListSummary[]>("/api/price-lists");

export const getPriceList = (slug: string) =>
  request<PriceListDetail>(`/api/price-lists/${encodeURIComponent(slug)}`);
