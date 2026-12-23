-- CreateEnum
CREATE TYPE "PriceItemKind" AS ENUM ('SERVICE', 'PACKAGE', 'PACKAGE_COMPONENT');

-- CreateTable
CREATE TABLE "price_lists" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "effectiveDate" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "price_lists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "price_sections" (
    "id" TEXT NOT NULL,
    "priceListId" TEXT NOT NULL,
    "parentId" TEXT,
    "name" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "price_sections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "price_list_items" (
    "id" TEXT NOT NULL,
    "priceListId" TEXT NOT NULL,
    "sectionId" TEXT,
    "parentId" TEXT,
    "kind" "PriceItemKind" NOT NULL DEFAULT 'SERVICE',
    "lpuCode" TEXT,
    "nomenclatureCode" TEXT,
    "name" TEXT NOT NULL,
    "price" DECIMAL(12,2),
    "unit" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "price_list_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "price_lists_slug_key" ON "price_lists"("slug");

-- CreateIndex
CREATE INDEX "price_sections_priceListId_parentId_idx" ON "price_sections"("priceListId", "parentId");

-- CreateIndex
CREATE INDEX "price_list_items_priceListId_sectionId_idx" ON "price_list_items"("priceListId", "sectionId");

-- CreateIndex
CREATE INDEX "price_list_items_parentId_idx" ON "price_list_items"("parentId");

-- AddForeignKey
ALTER TABLE "price_sections" ADD CONSTRAINT "price_sections_priceListId_fkey" FOREIGN KEY ("priceListId") REFERENCES "price_lists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "price_sections" ADD CONSTRAINT "price_sections_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "price_sections"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "price_list_items" ADD CONSTRAINT "price_list_items_priceListId_fkey" FOREIGN KEY ("priceListId") REFERENCES "price_lists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "price_list_items" ADD CONSTRAINT "price_list_items_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "price_sections"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "price_list_items" ADD CONSTRAINT "price_list_items_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "price_list_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;
