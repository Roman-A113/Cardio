import type { PriceListItem } from "@/entities/price-list";
import { EditablePrice } from "./EditablePrice";

type Props = {
  item: PriceListItem;
  isAdmin: boolean;
  onPriceSave: (id: string, price: number | null) => Promise<void>;
};

export function CheckUpPackage({ item, isAdmin, onPriceSave }: Props) {
  return (
    <article className="price-package">
      <div className="price-package__header">
        <h3 className="price-package__name">{item.name}</h3>
        <span className="price-package__price">
          <EditablePrice
            id={item.id}
            name={item.name}
            price={item.price}
            isAdmin={isAdmin}
            onSave={onPriceSave}
          />
        </span>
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
