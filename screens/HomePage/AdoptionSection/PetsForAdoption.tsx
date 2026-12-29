import { EmptyState } from "@/components/layout/EmptyState";
import { getPets } from "@/services/pets";
import { calculatePetAge } from "@/utils/calculatePetAge";
import Image from "next/image";
import Link from "next/link";
import { petCoverUrl } from "@/utils/petImage";

export async function PetsForAdoption() {
  const pets = await getPets({
    status: ["AVAILABLE"],
    limit: 5,
  });

  return (
    <>
      {pets.data.length ? (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {pets.data.map((pet, index) => (
            <li
              key={pet.id}
              className={`${index === 0 ? "col-span-2 row-span-2" : ""}`}
            >
              <Link
                href={`/pets/${pet.id}`}
                className="group relative flex aspect-square overflow-hidden rounded-3xl md:aspect-4/3"
              >
                <Image
                  src={petCoverUrl(pet)}
                  alt={`Foto de ${pet.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"
                />

                <div className="relative mt-auto w-full p-5 text-white">
                  <p className="text-2xl font-bold">{pet.name}</p>
                  <p className="text-sm text-white/80">
                    {pet.gender === "FEMALE" ? "Fêmea" : "Macho"} ·{" "}
                    {calculatePetAge(pet.birthDate)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon="🐾"
          title="Nenhum animal disponível no momento"
          description="Continue acompanhando nosso trabalho. Novos animais podem chegar a qualquer momento."
        />
      )}
    </>
  );
}
