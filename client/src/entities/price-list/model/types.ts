export type PriceItemKind = "SERVICE" | "PACKAGE" | "PACKAGE_COMPONENT";

export interface PriceListItem {
  id: string;
  kind: PriceItemKind;
  lpuCode: string | null;
  nomenclatureCode: string | null;
  name: string;
  price: number | null;
  unit: string | null;
  components: PriceListItem[];
}

export interface PriceSection {
  id: string;
  name: string;
  items: PriceListItem[];
  children: PriceSection[];
}

export interface PriceListSummary {
  id: string;
  slug: string;
  title: string;
  effectiveDate: string | null;
}

export interface PriceListDetail extends PriceListSummary {
  sections: PriceSection[];
}
