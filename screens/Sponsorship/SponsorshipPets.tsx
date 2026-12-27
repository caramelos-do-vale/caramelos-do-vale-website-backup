import { EmptyState } from "@/components/layout/EmptyState";
import { PetsSection } from "./PetsSection";
import { getAllPets } from "@/services/pets";

export async function SponsorshipPets() {
  // Whole list (every page): pairs are built from it. Adopted pets are included.
  const pets = await getAllPets({ needsSponsorship: true });

  if (!pets.length) {
    return (
      <EmptyState
        icon="💛"
        title="Nenhum animal disponível para apadrinhamento"
        description="No momento não temos animais disponíveis para apadrinhamento. Continue acompanhando nosso trabalho."
      />
    );
  }

  return <PetsSection pets={pets} />;
}
