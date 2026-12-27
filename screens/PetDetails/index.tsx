import { getPetById } from "@/services/pets";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MoveLeftIcon } from "lucide-react";
import { PetMainImages } from "./PetMainImages";
import { PetDetails } from "./PetDetails";
import { PetImageGallery } from "./PetImageGallery";
import { notFound } from "next/navigation";
import { PetOriginProps } from "@/type/PetOrigin";
import { petCoverUrl } from "@/utils/petImage";

interface IPetDetailsPage {
  petId: string;
  origin?: PetOriginProps;
}

export async function PetDetailsPage({
  petId,
  origin = "adoption",
}: IPetDetailsPage) {
  const pet = await getPetById(petId);

  if (!pet) notFound();

  // The other pet of the pair may not be public (e.g. unavailable): then it is not shown.
  const petPair = pet.tutorship?.otherPet?.id
    ? await getPetById(pet.tutorship.otherPet.id)
    : null;

  return (
    <>
      <section aria-labelledby="pet-name">
        <Container className="flex flex-col gap-3 pt-4 pb-16">
          <ButtonLink
            href={origin === "sponsorship" ? "/sponsorship" : "/pets"}
            variant="secondary"
            appearance="ghost"
            icon={<MoveLeftIcon size={14} aria-hidden="true" />}
            iconPosition="left"
            className="w-fit"
          >
            Voltar para {origin === "sponsorship" ? "apadrinhamento" : "pets"}
          </ButtonLink>
          <div className="flex flex-col gap-10 md:grid md:grid-cols-2 md:gap-16">
            <PetMainImages
              images={pet.gallery}
              petName={pet.name}
              petProfileImg={petCoverUrl(pet)}
            />
            <PetDetails pet={pet} petPair={petPair} />
          </div>
        </Container>
      </section>
      {pet.gallery?.length ? (
        <PetImageGallery
          images={pet.gallery}
          petName={pet.name}
          petGender={pet.gender}
        />
      ) : (
        <></>
      )}
    </>
  );
}
