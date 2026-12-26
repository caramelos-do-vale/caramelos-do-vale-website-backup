import { EmptyState } from "@/components/layout/EmptyState";
import { getProducts } from "@/services/products";
import { getProductTypes } from "@/services/productTypes";
import { ProductsSection } from "./ProductsSection";

interface IProductsContent {
  searchParams: {
    search?: string;
    typeId?: string;
  };
}

export async function ProductsContent({ searchParams }: IProductsContent) {
  const search = searchParams.search?.trim() || undefined;
  const typeId = searchParams.typeId || undefined;
  const hasActiveFilters = Boolean(search || typeId);

  // The public catalog has no "load more" UI, so request the backend's max
  // page size to make sure every product (available and unavailable) is shown.
  const [products, productTypes] = await Promise.all([
    getProducts({
      limit: 100,
      ...(search && { search }),
      ...(typeId && { typeId: [typeId] }),
    }),
    getProductTypes(),
  ]);

  // Only the truly-empty catalog gets the "store is being updated" message —
  // zero results from an active filter is handled inside ProductsSection,
  // which also offers a "clear filters" action.
  if (!hasActiveFilters && !products.data.length) {
    return (
      <EmptyState
        icon="🛍️"
        title="Nenhum produto disponível no momento"
        description="Nossa lojinha está sendo atualizada. Volte em breve para conferir nossas novidades."
      />
    );
  }

  return (
    <ProductsSection
      products={products.data}
      productTypes={productTypes}
      initialSearch={searchParams.search ?? ""}
      initialTypeId={searchParams.typeId ?? ""}
    />
  );
}
