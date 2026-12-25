import { updatePriceListItemPrice } from "@/entities/price-list";
import { useAuth } from "@/features/auth";
import { usePriceLists } from "../model/usePriceLists";
import { PriceListAccordion } from "./PriceListAccordion";
import { PriceListSwitch } from "./PriceListSwitch";
import "./PriceListPage.css";

export default function PriceListPage() {
  const {
    lists,
    activeSlug,
    setActiveSlug,
    priceList,
    isLoading,
    error,
    retry,
  } = usePriceLists();
  const { user } = useAuth();
  const isAdmin = user?.role === "ADMIN";

  const savePrice = async (id: string, price: number | null) => {
    await updatePriceListItemPrice(id, price);
    retry();
  };

  return (
    <section className="price-list-page">
      <div className="price-list-page__content">
        <h1 className="price-list-page__title">Прейскурант</h1>
        <p className="price-list-page__intro">
          Прейскурант платных медицинских услуг института. Выберите прайс-лист и
          раздел, чтобы посмотреть перечень и стоимость.
        </p>

        {lists.length > 0 && (
          <PriceListSwitch
            lists={lists}
            activeSlug={activeSlug}
            onChange={setActiveSlug}
          />
        )}

        {error && (
          <div className="price-list-page__error" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="price-list-page__retry"
              onClick={retry}
            >
              Попробовать ещё раз
            </button>
          </div>
        )}

        {isLoading && !error && (
          <p className="price-list-page__status">Загрузка прайс-листа…</p>
        )}

        {!isLoading && !error && priceList && (
          <PriceListAccordion
            priceList={priceList}
            isAdmin={isAdmin}
            onPriceSave={savePrice}
          />
        )}
      </div>
    </section>
  );
}
