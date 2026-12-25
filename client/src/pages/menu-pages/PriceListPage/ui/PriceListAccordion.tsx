import type { PriceListDetail, PriceSection } from "@/entities/price-list";
import { CheckUpPackage } from "./CheckUpPackage";
import { PriceTable } from "./PriceTable";

type SectionContentProps = {
  section: PriceSection;
  isAdmin: boolean;
  onPriceSave: (id: string, price: number | null) => Promise<void>;
};

function SectionContent({ section, isAdmin, onPriceSave }: SectionContentProps) {
  const services = section.items.filter((item) => item.kind === "SERVICE");
  const packages = section.items.filter((item) => item.kind === "PACKAGE");

  return (
    <>
      {services.length > 0 && (
        <PriceTable
          items={services}
          isAdmin={isAdmin}
          onPriceSave={onPriceSave}
        />
      )}

      {packages.length > 0 && (
        <div className="price-packages">
          {packages.map((pkg) => (
            <CheckUpPackage
              key={pkg.id}
              item={pkg}
              isAdmin={isAdmin}
              onPriceSave={onPriceSave}
            />
          ))}
        </div>
      )}

      {section.children.map((child) => (
        <section key={child.id} className="price-subsection">
          <h3 className="price-subsection__title">{child.name}</h3>
          <SectionContent
            section={child}
            isAdmin={isAdmin}
            onPriceSave={onPriceSave}
          />
        </section>
      ))}
    </>
  );
}

function countItems(section: PriceSection): number {
  return (
    section.items.length +
    section.children.reduce((sum, child) => sum + countItems(child), 0)
  );
}

function pluralize(count: number, forms: [string, string, string]): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return forms[1];
  }
  return forms[2];
}

function formatCountLabel(section: PriceSection, count: number): string {
  const isOnlyPackages =
    section.items.length > 0 &&
    section.items.every((item) => item.kind === "PACKAGE");
  if (isOnlyPackages) {
    return `${count} ${pluralize(count, ["чекап", "чекапа", "чекапов"])}`;
  }
  return `${count} ${pluralize(count, ["позиция", "позиции", "позиций"])}`;
}

type Props = {
  priceList: PriceListDetail;
  isAdmin: boolean;
  onPriceSave: (id: string, price: number | null) => Promise<void>;
};

export function PriceListAccordion({ priceList, isAdmin, onPriceSave }: Props) {
  return (
    <div className="price-list">
      {priceList.sections.map((section, index) => (
        <details key={section.id} className="price-section" open={index === 0}>
          <summary className="price-section__summary">
            <span className="price-section__title">{section.name}</span>
            <span className="price-section__meta">
              {formatCountLabel(section, countItems(section))}
            </span>
          </summary>
          <div className="price-section__body">
            <SectionContent
              section={section}
              isAdmin={isAdmin}
              onPriceSave={onPriceSave}
            />
          </div>
        </details>
      ))}
    </div>
  );
}
