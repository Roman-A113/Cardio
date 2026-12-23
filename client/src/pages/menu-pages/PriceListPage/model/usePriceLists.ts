import { useCallback, useEffect, useState } from "react";
import { getPriceList, getPriceLists } from "@/entities/price-list";
import type { PriceListDetail, PriceListSummary } from "@/entities/price-list";

const DEFAULT_SLUG = "price-2026";

export function usePriceLists() {
  const [lists, setLists] = useState<PriceListSummary[]>([]);
  const [activeSlug, setActiveSlug] = useState("");
  const [priceList, setPriceList] = useState<PriceListDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    const loadLists = async () => {
      try {
        setIsLoading(true);
        const result = await getPriceLists();
        if (!isCurrent) return;

        setLists(result);
        setError("");
        setActiveSlug((current) => {
          if (current && result.some((item) => item.slug === current)) {
            return current;
          }
          return (
            result.find((item) => item.slug === DEFAULT_SLUG)?.slug ??
            result[0]?.slug ??
            ""
          );
        });

        if (result.length === 0) {
          setPriceList(null);
          setIsLoading(false);
        }
      } catch (err) {
        console.error("Could not load price lists:", err);
        if (isCurrent) {
          setError(
            "Не удалось загрузить список прайс-листов. Проверьте подключение к серверу.",
          );
          setIsLoading(false);
        }
      }
    };

    void loadLists();

    return () => {
      isCurrent = false;
    };
  }, [reloadKey]);

  useEffect(() => {
    if (!activeSlug) return;

    let isCurrent = true;

    const loadList = async () => {
      try {
        setIsLoading(true);
        const result = await getPriceList(activeSlug);
        if (!isCurrent) return;
        setPriceList(result);
        setError("");
      } catch (err) {
        console.error(`Could not load price list ${activeSlug}:`, err);
        if (isCurrent) {
          setPriceList(null);
          setError(
            "Не удалось загрузить прайс-лист. Проверьте подключение к серверу.",
          );
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    };

    void loadList();

    return () => {
      isCurrent = false;
    };
  }, [activeSlug, reloadKey]);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  return {
    lists,
    activeSlug,
    setActiveSlug,
    priceList,
    isLoading,
    error,
    retry,
  };
}
