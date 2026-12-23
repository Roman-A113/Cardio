import type { PriceListItem } from "@/entities/price-list";
import { formatPrice } from "../lib/formatPrice";

type Props = {
  items: PriceListItem[];
};

export function PriceTable({ items }: Props) {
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
                {formatPrice(item.price)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
