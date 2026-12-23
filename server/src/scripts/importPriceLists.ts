import { randomUUID } from "node:crypto";
import XLSX from "xlsx";
import { prisma } from "../db/data-source.js";

type Cell = unknown;
type SheetRow = Cell[];

type ItemKind = "SERVICE" | "PACKAGE" | "PACKAGE_COMPONENT";

interface ParsedItem {
  kind: ItemKind;
  lpuCode: string | null;
  nomenclatureCode: string | null;
  name: string;
  price: string | null;
  unit: string | null;
  sortOrder: number;
  components: ParsedItem[];
}

interface ParsedSection {
  name: string;
  sortOrder: number;
  items: ParsedItem[];
  children: ParsedSection[];
}

interface ParsedPriceList {
  slug: string;
  title: string;
  effectiveDate: Date | null;
  sections: ParsedSection[];
}

interface SectionRow {
  id: string;
  parentId: string | null;
  name: string;
  sortOrder: number;
  level: number;
}

interface ItemRow {
  id: string;
  sectionId: string | null;
  parentId: string | null;
  kind: ItemKind;
  lpuCode: string | null;
  nomenclatureCode: string | null;
  name: string;
  price: string | null;
  unit: string | null;
  sortOrder: number;
}

const toText = (value: Cell): string => {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.replace(/\u00a0/g, " ").trim();
  if (typeof value === "number") return String(value);
  return String(value).trim();
};

const parsePrice = (value: Cell): string | null => {
  if (value === null || value === undefined) return null;
  if (typeof value === "number") {
    return Number.isFinite(value) ? value.toFixed(2) : null;
  }
  const normalized = toText(value).replace(/\s+/g, "").replace(",", ".");
  if (!normalized) return null;
  if (normalized === "-" || normalized.toLowerCase() === "нет") return null;
  const number = Number(normalized);
  if (!Number.isFinite(number)) return null;
  return number.toFixed(2);
};

const isNumeric = (value: Cell): boolean => {
  if (typeof value === "number") return Number.isFinite(value);
  const text = toText(value).replace(",", ".");
  return text !== "" && Number.isFinite(Number(text));
};

const parseUnit = (
  value: Cell,
  warnings: string[],
  context: string,
): string | null => {
  if (value === null || value === undefined) return null;
  if (typeof value === "number") {
    warnings.push(
      `${context}: числовое значение в колонке «Столбец2» пропущено`,
    );
    return null;
  }
  const text = toText(value);
  if (!text || text === "-") return null;
  if (/^\d+(\.\d+)?$/.test(text)) {
    warnings.push(
      `${context}: числовое значение «${text}» в «Столбец2» пропущено`,
    );
    return null;
  }
  return text;
};

const readSheet = (path: string, sheetName: string): SheetRow[] => {
  const workbook = XLSX.readFile(path, { cellDates: false });
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`Лист «${sheetName}» не найден в файле ${path}`);
  }
  return XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    raw: true,
    defval: null,
    blankrows: true,
  }) as unknown as SheetRow[];
};

const findHeaderRow = (rows: SheetRow[], marker: string): number => {
  const index = rows.findIndex((row) =>
    row.some((cell) => toText(cell).includes(marker)),
  );
  if (index === -1) {
    throw new Error(`Не найдена строка заголовка с «${marker}»`);
  }
  return index;
};

const findColumn = (
  header: SheetRow,
  matcher: (value: string) => boolean,
  label: string,
): number => {
  const index = header.findIndex((cell) => matcher(toText(cell)));
  if (index === -1) {
    throw new Error(`Не найдена колонка «${label}»`);
  }
  return index;
};

const parsePriceList2026 = (
  path: string,
  warnings: string[],
): ParsedPriceList => {
  const rows = readSheet(path, "Лист1");
  const headerIndex = findHeaderRow(rows, "Код ЛПУ");
  const header = rows[headerIndex];
  const lpuCol = findColumn(header, (v) => v === "Код ЛПУ", "Код ЛПУ");
  const nomenclatureCol = findColumn(
    header,
    (v) => v.includes("Номенклатурный код"),
    "Номенклатурный код",
  );
  const nameCol = findColumn(
    header,
    (v) => v === "Наименование",
    "Наименование",
  );
  const priceCol = findColumn(header, (v) => v === "Цена", "Цена");

  const sections: ParsedSection[] = [];
  const sectionByName = new Map<string, ParsedSection>();
  const createSection = (name: string): ParsedSection => {
    const existing = sectionByName.get(name);
    if (existing) return existing;
    const section: ParsedSection = {
      name,
      sortOrder: sections.length,
      items: [],
      children: [],
    };
    sections.push(section);
    sectionByName.set(name, section);
    return section;
  };

  let checkUpSection: ParsedSection | null = null;
  let currentSection: ParsedSection | null = null;
  let currentSubsection: ParsedSection | null = null;
  let currentPackage: ParsedItem | null = null;
  let itemOrder = 0;

  for (let rowIndex = headerIndex + 1; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex];
    if (!row) continue;

    const lpu = toText(row[lpuCol]);
    const nomenclature = toText(row[nomenclatureCol]);
    const name = toText(row[nameCol]);
    const priceCell = row[priceCol];
    const componentPriceCell = row[priceCol + 1];
    const hasExtraCells = row.some(
      (cell, index) =>
        index !== lpuCol &&
        index !== nomenclatureCol &&
        index !== nameCol &&
        index !== priceCol &&
        index !== priceCol + 1 &&
        toText(cell) !== "",
    );

    if (
      !lpu &&
      !nomenclature &&
      !name &&
      !toText(priceCell) &&
      !toText(componentPriceCell) &&
      !hasExtraCells
    ) {
      continue;
    }

    if (/^\d+\.\s*чек-ап$/i.test(lpu)) {
      if (!name) {
        warnings.push(
          `строка ${rowIndex + 1}: пакет без наименования пропущен`,
        );
        continue;
      }
      checkUpSection ??= createSection("Check-Up");
      const item: ParsedItem = {
        kind: "PACKAGE",
        lpuCode: lpu || null,
        nomenclatureCode: nomenclature || null,
        name,
        price: parsePrice(priceCell),
        unit: null,
        sortOrder: checkUpSection.items.length,
        components: [],
      };
      checkUpSection.items.push(item);
      currentPackage = item;
      currentSection = checkUpSection;
      currentSubsection = null;
      continue;
    }

    if (currentPackage) {
      if (!name && isNumeric(componentPriceCell)) {
        currentPackage = null;
        continue;
      }
      if (!lpu && !nomenclature && name && isNumeric(componentPriceCell)) {
        currentPackage.components.push({
          kind: "PACKAGE_COMPONENT",
          lpuCode: null,
          nomenclatureCode: null,
          name,
          price: parsePrice(componentPriceCell),
          unit: null,
          sortOrder: currentPackage.components.length,
          components: [],
        });
        continue;
      }
    }

    if (
      lpu &&
      !nomenclature &&
      !name &&
      !toText(priceCell) &&
      !toText(componentPriceCell) &&
      !hasExtraCells
    ) {
      currentSection = createSection(lpu);
      currentSubsection = null;
      currentPackage = null;
      itemOrder = 0;
      continue;
    }

    if (
      !lpu &&
      !nomenclature &&
      name &&
      !toText(priceCell) &&
      !isNumeric(componentPriceCell)
    ) {
      if (!currentSection) {
        currentSection = createSection("Прочее");
      }
      const subsection: ParsedSection = {
        name,
        sortOrder: currentSection.children.length,
        items: [],
        children: [],
      };
      currentSection.children.push(subsection);
      currentSubsection = subsection;
      currentPackage = null;
      itemOrder = 0;
      continue;
    }

    if (name && lpu) {
      if (!currentSection) {
        currentSection = createSection("Прочее");
      }
      const target = currentSubsection ?? currentSection;
      target.items.push({
        kind: "SERVICE",
        lpuCode: lpu || null,
        nomenclatureCode: nomenclature || null,
        name,
        price: parsePrice(priceCell),
        unit: null,
        sortOrder: itemOrder,
        components: [],
      });
      itemOrder += 1;
    }
  }

  const nonEmptySections = sections.filter(
    (section) =>
      section.items.length > 0 ||
      section.children.some((child) => child.items.length > 0),
  );

  return {
    slug: "price-2026",
    title: "Прейскурант на платные медицинские услуги 2026",
    effectiveDate: new Date("2026-07-31T00:00:00.000Z"),
    sections: nonEmptySections,
  };
};

const parseTariffs = (path: string, warnings: string[]): ParsedPriceList => {
  const rows = readSheet(path, "Тарифы");
  const headerIndex = findHeaderRow(rows, "Наименование процедуры");
  const header = rows[headerIndex];
  const numberCol = findColumn(header, (v) => v === "Столбец1", "Столбец1");
  const codeCol = findColumn(header, (v) => v === "Код", "Код");
  const nameCol = findColumn(
    header,
    (v) => v.includes("Наименование процедуры"),
    "Наименование процедуры",
  );
  const priceCol = findColumn(header, (v) => v === "Цена", "Цена");
  const unitCol = findColumn(header, (v) => v === "Столбец2", "Столбец2");

  const sections: ParsedSection[] = [];
  const sectionByName = new Map<string, ParsedSection>();
  const createSection = (name: string): ParsedSection => {
    const existing = sectionByName.get(name);
    if (existing) return existing;
    const section: ParsedSection = {
      name,
      sortOrder: sections.length,
      items: [],
      children: [],
    };
    sections.push(section);
    sectionByName.set(name, section);
    return section;
  };

  let currentSection: ParsedSection | null = null;

  for (let rowIndex = headerIndex + 1; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex];
    if (!row) continue;

    const number = toText(row[numberCol]);
    const code = toText(row[codeCol]);
    const name = toText(row[nameCol]);

    if (number && !code && !name && !toText(row[priceCol])) {
      currentSection = createSection(number);
      continue;
    }

    if (name) {
      if (!currentSection) {
        currentSection = createSection("Прочее");
      }
      currentSection.items.push({
        kind: "SERVICE",
        lpuCode: code || null,
        nomenclatureCode: null,
        name,
        price: parsePrice(row[priceCol]),
        unit: parseUnit(row[unitCol], warnings, `строка ${rowIndex + 1}`),
        sortOrder: currentSection.items.length,
        components: [],
      });
    }
  }

  return {
    slug: "tariffs-cardiolab",
    title: "Тарифы кардиолаборатория",
    effectiveDate: null,
    sections: sections.filter((section) => section.items.length > 0),
  };
};

const savePriceList = async (priceList: ParsedPriceList) => {
  const sectionRows: SectionRow[] = [];
  const sectionIdByObject = new Map<ParsedSection, string>();

  const collectSections = (
    list: ParsedSection[],
    parentId: string | null,
    level: number,
  ) => {
    for (const section of list) {
      const id = randomUUID();
      sectionIdByObject.set(section, id);
      sectionRows.push({
        id,
        parentId,
        name: section.name,
        sortOrder: section.sortOrder,
        level,
      });
      collectSections(section.children, id, level + 1);
    }
  };
  collectSections(priceList.sections, null, 0);

  const plainItemRows: ItemRow[] = [];
  const packageRows: ItemRow[] = [];
  const componentRows: ItemRow[] = [];

  const collectItems = (sections: ParsedSection[]) => {
    for (const section of sections) {
      const sectionId = sectionIdByObject.get(section) ?? null;
      for (const item of section.items) {
        if (item.kind === "PACKAGE") {
          const packageId = randomUUID();
          packageRows.push({
            id: packageId,
            sectionId,
            parentId: null,
            kind: item.kind,
            lpuCode: item.lpuCode,
            nomenclatureCode: item.nomenclatureCode,
            name: item.name,
            price: item.price,
            unit: item.unit,
            sortOrder: item.sortOrder,
          });
          for (const component of item.components) {
            componentRows.push({
              id: randomUUID(),
              sectionId: null,
              parentId: packageId,
              kind: component.kind,
              lpuCode: component.lpuCode,
              nomenclatureCode: component.nomenclatureCode,
              name: component.name,
              price: component.price,
              unit: component.unit,
              sortOrder: component.sortOrder,
            });
          }
        } else {
          plainItemRows.push({
            id: randomUUID(),
            sectionId,
            parentId: null,
            kind: item.kind,
            lpuCode: item.lpuCode,
            nomenclatureCode: item.nomenclatureCode,
            name: item.name,
            price: item.price,
            unit: item.unit,
            sortOrder: item.sortOrder,
          });
        }
      }
      collectItems(section.children);
    }
  };
  collectItems(priceList.sections);

  const totalSections = sectionRows.length;
  const totalItems =
    plainItemRows.length + packageRows.length + componentRows.length;

  await prisma.$transaction(
    async (tx) => {
      const list = await tx.priceList.upsert({
        where: { slug: priceList.slug },
        update: {
          title: priceList.title,
          effectiveDate: priceList.effectiveDate,
          isActive: true,
        },
        create: {
          slug: priceList.slug,
          title: priceList.title,
          effectiveDate: priceList.effectiveDate,
          isActive: true,
        },
      });

      await tx.priceListItem.deleteMany({ where: { priceListId: list.id } });
      await tx.priceSection.deleteMany({ where: { priceListId: list.id } });

      const sectionsByLevel = new Map<number, SectionRow[]>();
      for (const row of sectionRows) {
        const listForLevel = sectionsByLevel.get(row.level) ?? [];
        listForLevel.push(row);
        sectionsByLevel.set(row.level, listForLevel);
      }
      for (const level of [...sectionsByLevel.keys()].sort((a, b) => a - b)) {
        const rows = (sectionsByLevel.get(level) ?? []).map((row) => ({
          id: row.id,
          priceListId: list.id,
          parentId: row.parentId,
          name: row.name,
          sortOrder: row.sortOrder,
        }));
        if (rows.length > 0) {
          await tx.priceSection.createMany({ data: rows });
        }
      }

      const baseItems = [...plainItemRows, ...packageRows].map((row) => ({
        id: row.id,
        priceListId: list.id,
        sectionId: row.sectionId,
        parentId: row.parentId,
        kind: row.kind,
        lpuCode: row.lpuCode,
        nomenclatureCode: row.nomenclatureCode,
        name: row.name,
        price: row.price,
        unit: row.unit,
        sortOrder: row.sortOrder,
      }));
      if (baseItems.length > 0) {
        await tx.priceListItem.createMany({ data: baseItems });
      }

      const components = componentRows.map((row) => ({
        id: row.id,
        priceListId: list.id,
        sectionId: row.sectionId,
        parentId: row.parentId,
        kind: row.kind,
        lpuCode: row.lpuCode,
        nomenclatureCode: row.nomenclatureCode,
        name: row.name,
        price: row.price,
        unit: row.unit,
        sortOrder: row.sortOrder,
      }));
      if (components.length > 0) {
        await tx.priceListItem.createMany({ data: components });
      }
    },
    { timeout: 30000 },
  );

  console.log(
    `Импортирован прайс «${priceList.title}»: разделов ${totalSections}, позиций ${totalItems}`,
  );
};

const main = async () => {
  const price2026Path = process.argv[2];
  const tariffsPath = process.argv[3];

  if (!price2026Path || !tariffsPath) {
    console.error(
      "Использование: npm run import:price-lists -- <прейскурант.xlsx> <тарифы.xlsx>",
    );
    process.exitCode = 1;
    return;
  }

  const warnings: string[] = [];

  const price2026 = parsePriceList2026(price2026Path, warnings);
  const tariffs = parseTariffs(tariffsPath, warnings);

  await savePriceList(price2026);
  await savePriceList(tariffs);

  if (warnings.length > 0) {
    console.warn(`Предупреждений: ${warnings.length}`);
    for (const warning of warnings) {
      console.warn(`- ${warning}`);
    }
  }
};

main()
  .catch((error) => {
    console.error("Ошибка импорта прайс-листов:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
