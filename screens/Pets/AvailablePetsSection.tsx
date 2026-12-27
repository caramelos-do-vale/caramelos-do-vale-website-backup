"use client";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useEffect, useOptimistic, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PetCard } from "@/components/ui/PetCard";
import { Select } from "@/components/ui/Select";
import { IPet } from "@/type/Pet";
import { EmptyState } from "@/components/layout/EmptyState";
import { AGE_OPTIONS, GENDER_OPTIONS, SIZE_OPTIONS } from "@/utils/petFilters";
import { AvailablePetsResultsSkeleton } from "@/components/layout/Skeleton/AvailablePetsSkeleton";

const SEARCH_DEBOUNCE_MS = 300;

interface IFilters {
  search: string;
  size: string;
  gender: string;
  age: string;
}

interface IAvailablePetsSection {
  pets: IPet[];
  total: number;
  page: number;
  pageSize: number;
  filters: IFilters;
}

export function AvailablePetsSection({
  pets,
  total,
  page,
  pageSize,
  filters,
}: IAvailablePetsSection) {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(filters.search);
  // The navigation runs in a transition: the filters stay mounted and the current results
  // stay on screen until the new ones arrive; meanwhile only the results show a skeleton.
  const [isPending, startTransition] = useTransition();
  // Selected values shown while the new results load (the props still hold the old URL).
  const [shownFilters, setShownFilters] = useOptimistic(filters);
  // Last search sent to the URL, and the URL search last seen: tells our own navigation
  // apart from an outside one (e.g. the menu link), which must reset the input.
  const [requestedSearch, setRequestedSearch] = useState(filters.search);
  const [urlSearch, setUrlSearch] = useState(filters.search);
  if (filters.search !== urlSearch) {
    setUrlSearch(filters.search);
    if (filters.search !== requestedSearch) {
      setSearch(filters.search);
      setRequestedSearch(filters.search);
    }
  }
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  function navigate(next: Partial<IFilters> & { page?: number }) {
    const merged = { ...shownFilters, search, ...next };
    const params = new URLSearchParams();
    if (merged.search.trim()) params.set("search", merged.search.trim());
    if (merged.size) params.set("size", merged.size);
    if (merged.gender) params.set("gender", merged.gender);
    if (merged.age) params.set("age", merged.age);
    // Any filter change goes back to the first page.
    if (next.page && next.page > 1) params.set("page", String(next.page));
    const query = params.toString();
    setRequestedSearch(merged.search.trim());
    startTransition(() => {
      setShownFilters({
        search: merged.search.trim(),
        size: merged.size,
        gender: merged.gender,
        age: merged.age,
      });
      router.replace(`${pathname}${query ? `?${query}` : ""}`, {
        scroll: false,
      });
    });
  }

  useEffect(() => {
    if (search === filters.search) return;
    const timer = setTimeout(() => navigate({ search }), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  return (
    <section aria-labelledby="available-pets-title">
      <Container className="py-16">
        <h2 id="available-pets-title" className="sr-only">
          Animais disponíveis para adoção
        </h2>
        <div className="mb-10 flex flex-col gap-4">
          <div className="grid">
            <label className="relative">
              <span className="sr-only">Buscar animal</span>

              <Search
                aria-hidden="true"
                size={18}
                className="text-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
              />

              <input
                type="search"
                placeholder="Buscar por nome..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="border-border placeholder:text-muted focus:border-yellow focus:ring-yellow/10 h-13 w-full rounded-2xl border bg-white pr-4 pl-11 text-sm transition-colors outline-none focus:ring-4"
              />
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Select
              id="size_select"
              label="Porte"
              value={shownFilters.size}
              onChange={(value) => navigate({ size: value })}
              options={SIZE_OPTIONS}
            />
            <Select
              id="gender_select"
              label="Sexo"
              value={shownFilters.gender}
              onChange={(value) => navigate({ gender: value })}
              options={GENDER_OPTIONS}
            />
            <Select
              id="age_select"
              label="Idade"
              value={shownFilters.age}
              onChange={(value) => navigate({ age: value })}
              options={AGE_OPTIONS}
            />
          </div>

          <p
            className="text-muted text-sm"
            aria-live="polite"
            aria-atomic="true"
          >
            {isPending ? (
              "Buscando animais..."
            ) : (
              <>
                <strong className="text-dark">{total}</strong>{" "}
                {total === 1 ? "animal encontrado" : "animais encontrados"}
              </>
            )}
          </p>
        </div>
        {isPending ? (
          <AvailablePetsResultsSkeleton />
        ) : pets.length ? (
          <>
            <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {pets.map((pet) => (
                <li key={pet.id}>
                  <PetCard pet={pet} />
                </li>
              ))}
            </ul>
            {totalPages > 1 && (
              <nav
                aria-label="Paginação"
                className="mt-10 flex items-center justify-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => navigate({ page: page - 1 })}
                  disabled={page <= 1}
                  className="border-border text-dark flex h-11 w-11 items-center justify-center rounded-full border bg-white disabled:opacity-40"
                  aria-label="Página anterior"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className="text-dark text-sm">
                  Página <strong>{page}</strong> de {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => navigate({ page: page + 1 })}
                  disabled={page >= totalPages}
                  className="border-border text-dark flex h-11 w-11 items-center justify-center rounded-full border bg-white disabled:opacity-40"
                  aria-label="Próxima página"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        ) : (
          <EmptyState
            icon="🐶"
            title="Nenhum pet encontrado"
            description="Tente alterar a pesquisa ou alterar os filtros."
          />
        )}
      </Container>
    </section>
  );
}
