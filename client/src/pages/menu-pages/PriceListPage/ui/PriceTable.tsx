import type { PriceListItem } from "@/entities/price-list";
import { EditablePrice } from "./EditablePrice";

type Props = {
  items: PriceListItem[];
  isAdmin: boolean;
  onPriceSave: (id: string, price: number | null) => Promise<void>;
};

export function PriceTable({ items, isAdmin, onPriceSave }: Props) {
  const showLpuCode = items.some((item) => item.lpuCode);
  const showNomenclature = items.some((item) => item.nomenclatureCode);
  const showUnit = items.some((item) => item.unit);

  return (
    <div className="price-table-wrapper">
      <table className="price-table">
        <thead>
          <tr>
            {showLpuCode && (
              <th scope="col">{showNomenclature ? "Код ЛПУ" : "Код"}</th>
            )}
            {showNomenclature && <th scope="col">Номенклатурный код</th>}
            <th scope="col">Наименование</th>
            {showUnit && <th scope="col">Срок готовности результатов</th>}
            <th scope="col" className="price-table__price-cell">
              Цена
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              {showLpuCode && <td>{item.lpuCode ?? "—"}</td>}
              {showNomenclature && <td>{item.nomenclatureCode ?? "—"}</td>}
              <td>{item.name}</td>
              {showUnit && <td>{item.unit ?? "—"}</td>}
              <td className="price-table__price-cell">
                <EditablePrice
                  id={item.id}
                  name={item.name}
                  price={item.price}
                  isAdmin={isAdmin}
                  onSave={onPriceSave}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
