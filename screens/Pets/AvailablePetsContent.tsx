import { getPets } from "@/services/pets";
import { AvailablePetsSection } from "./AvailablePetsSection";
import { EmptyState } from "@/components/layout/EmptyState";
import {
  PETS_PAGE_SIZE,
  PetsSearchParams,
  ageToBirthDateRange,
  isPetGender,
  isPetSize,
} from "@/utils/petFilters";

/** Filters and pagination run on the server, so no pet is left out of the list. */
export async function AvailablePetsContent({
  searchParams,
}: {
  searchParams: PetsSearchParams;
}) {
  const search = searchParams.search?.trim() || undefined;
  const size = isPetSize(searchParams.size) ? searchParams.size : undefined;
  const gender = isPetGender(searchParams.gender)
    ? searchParams.gender
    : undefined;
  const age = searchParams.age || undefined;
  const page = Math.max(1, Number.parseInt(searchParams.page ?? "1", 10) || 1);
  const hasActiveFilters = Boolean(search || size || gender || age);

  const pets = await getPets({
    status: ["AVAILABLE"],
    limit: PETS_PAGE_SIZE,
    page,
    sort: "createdAt:desc",
    ...(search && { search }),
    ...(size && { size: [size] }),
    ...(gender && { gender }),
    ...ageToBirthDateRange(age),
  });

  if (!hasActiveFilters && page === 1 && !pets.data.length) {
    return (
      <EmptyState
        icon="🐶"
        title="Nenhum pet disponível no momento"
        description="Continue acompanhando nosso trabalho. Novos animais podem chegar a qualquer momento."
      />
    );
  }

  return (
    <AvailablePetsSection
      pets={pets.data}
      total={pets.meta.total}
      page={page}
      pageSize={PETS_PAGE_SIZE}
      filters={{
        search: searchParams.search ?? "",
        size: size ?? "",
        gender: gender ?? "",
        age: age ?? "",
      }}
    />
  );
}
