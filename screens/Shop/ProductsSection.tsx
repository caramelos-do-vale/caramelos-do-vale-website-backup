"use client";
import { Search, X } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { ISelectOption, Select } from "@/components/ui/Select";
import { IProduct, IProductType } from "@/type/Product";
import { EmptyState } from "@/components/layout/EmptyState";
import { ShopResultsSkeleton } from "@/components/layout/Skeleton/ShopSkeleton";

const ALL_TYPES_VALUE = "";
const SEARCH_DEBOUNCE_MS = 300;

interface IProductsSection {
  products: IProduct[];
  productTypes: IProductType[];
  initialSearch: string;
  initialTypeId: string;
}

export function ProductsSection({
  products,
  productTypes,
  initialSearch,
  initialTypeId,
}: IProductsSection) {
  const router = useRouter();
  const pathname = usePathname();

  const [search, setSearch] = useState(initialSearch);
  const [selectedTypeId, setSelectedTypeId] = useState(initialTypeId);
  // The navigation runs in a transition: the filters stay mounted and the current results
  // stay on screen until the new ones arrive; meanwhile only the results show a skeleton.
  const [isPending, startTransition] = useTransition();
  // Last filters sent to the URL, and the URL filters last seen: tells our own navigation
  // apart from an outside one (e.g. the menu link), which must reset the inputs.
  const [requested, setRequested] = useState({
    search: initialSearch,
    typeId: initialTypeId,
  });
  const [urlFilters, setUrlFilters] = useState({
    search: initialSearch,
    typeId: initialTypeId,
  });
  if (
    initialSearch !== urlFilters.search ||
    initialTypeId !== urlFilters.typeId
  ) {
    setUrlFilters({ search: initialSearch, typeId: initialTypeId });
    if (
      initialSearch !== requested.search ||
      initialTypeId !== requested.typeId
    ) {
      setSearch(initialSearch);
      setSelectedTypeId(initialTypeId);
      setRequested({ search: initialSearch, typeId: initialTypeId });
    }
  }

  const hasActiveFilters = Boolean(search || selectedTypeId);

  const typeOptions: ISelectOption[] = [
    { label: "Todos", value: ALL_TYPES_VALUE },
    ...productTypes.map((type) => ({ label: type.name, value: type.id })),
  ];

  function applyFilters(nextSearch: string, nextTypeId: string) {
    const params = new URLSearchParams();

    if (nextSearch) params.set("search", nextSearch);
    if (nextTypeId) params.set("typeId", nextTypeId);

    const query = params.toString();
    setRequested({ search: nextSearch, typeId: nextTypeId });
    startTransition(() => {
      router.replace(`${pathname}${query ? `?${query}` : ""}`, {
        scroll: false,
      });
    });
  }

  // Debounce the URL/API update while the user is still typing, but keep
  // the input itself fully responsive.
  useEffect(() => {
    if (search === initialSearch) return;

    const timer = setTimeout(() => {
      applyFilters(search, selectedTypeId);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function handleTypeChange(value: string) {
    setSelectedTypeId(value);
    applyFilters(search, value);
  }

  function handleClearFilters() {
    setSearch("");
    setSelectedTypeId(ALL_TYPES_VALUE);
    applyFilters("", ALL_TYPES_VALUE);
  }

  return (
    <section aria-labelledby="products-title">
      <h2 id="products-title" className="sr-only">
        Produtos da loja
      </h2>
      <Container className="py-16">
        <div className="mb-10 flex flex-col items-end gap-4 md:grid md:grid-cols-5">
          <label className="relative col-span-4 flex-1">
            <span className="sr-only">Pesquisar produtos</span>

            <Search
              aria-hidden="true"
              size={18}
              className="text-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
            />

            <input
              type="search"
              placeholder="Buscar produto..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="border-border placeholder:text-muted focus:border-yellow focus:ring-yellow/10 h-13 w-full rounded-2xl border bg-white pr-4 pl-11 text-sm transition-colors outline-none focus:ring-4"
            />
          </label>

          <Select
            id="category_select"
            label="Categoria"
            value={selectedTypeId}
            onChange={handleTypeChange}
            options={typeOptions}
          />

          <p
            className="text-muted text-sm"
            aria-live="polite"
            aria-atomic="true"
          >
            {isPending ? (
              "Buscando produtos..."
            ) : (
              <>
                Mostrando{" "}
                <strong className="text-dark">{products.length}</strong>{" "}
                {products.length === 1 ? "produto" : "produtos"}
              </>
            )}
          </p>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="border-border hover:border-yellow focus-visible:ring-yellow/10 text-dark mb-6 inline-flex h-10 items-center gap-1.5 rounded-full border bg-white px-4 text-xs font-bold transition-colors focus-visible:ring-4 focus-visible:outline-none"
          >
            <X size={14} aria-hidden="true" />
            Limpar filtros
          </button>
        )}

        {isPending ? (
          <ShopResultsSkeleton />
        ) : products.length === 0 ? (
          <EmptyState
            icon="🛍️"
            title="Nenhum produto encontrado"
            description="Tente alterar a pesquisa ou selecionar outra categoria."
            action={
              hasActiveFilters ? (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="bg-dark text-yellow inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-sm font-bold transition-opacity hover:opacity-90"
                >
                  Limpar filtros
                </button>
              ) : undefined
            }
          />
        ) : (
          <ul className="grid gap-5 md:grid-cols-3">
            {products.map((product, index) => (
              <li key={product.id}>
                <ProductCard
                  expanded
                  variant={
                    index % 3 === 0
                      ? "primary"
                      : index % 3 === 1
                        ? "dark"
                        : "secondary"
                  }
                  product={product}
                  typeName={
                    productTypes.find((type) => type.id === product.typeId)
                      ?.name
                  }
                />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
