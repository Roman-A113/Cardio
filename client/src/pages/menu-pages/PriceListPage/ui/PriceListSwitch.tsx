import type { PriceListSummary } from "@/entities/price-list";

type Props = {
  lists: PriceListSummary[];
  activeSlug: string;
  onChange: (slug: string) => void;
};

export function PriceListSwitch({ lists, activeSlug, onChange }: Props) {
  return (
    <div className="price-list-switch" role="tablist" aria-label="Прайс-листы">
      {lists.map((list) => {
        const isActive = list.slug === activeSlug;
        return (
          <button
            key={list.slug}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`price-list-switch__button${
              isActive ? " price-list-switch__button--active" : ""
            }`}
            onClick={() => onChange(list.slug)}
          >
            {list.title}
          </button>
        );
      })}
    </div>
  );
}
