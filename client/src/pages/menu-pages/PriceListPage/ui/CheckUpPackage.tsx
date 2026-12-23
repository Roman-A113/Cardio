import type { PriceListItem } from "@/entities/price-list";
import { formatPrice } from "../lib/formatPrice";

type Props = {
  item: PriceListItem;
};

export function CheckUpPackage({ item }: Props) {
  return (
    <article className="price-package">
      <div className="price-package__header">
        <h3 className="price-package__name">{item.name}</h3>
        <span className="price-package__price">{formatPrice(item.price)}</span>
      </div>

      {item.components.length > 0 && (
        <details className="price-package__details">
          <summary>Состав пакета</summary>
          <p className="price-package__note">В стоимость пакета входят:</p>
          <ul className="price-package__list">
            {item.components.map((component) => (
              <li key={component.id}>{component.name}</li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}
