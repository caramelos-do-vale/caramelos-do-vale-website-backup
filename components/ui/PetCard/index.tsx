import Image from "next/image";
import Link from "next/link";
import { Heart, MoveRight } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { IPet } from "@/type/Pet";
import { calculatePetAge } from "@/utils/calculatePetAge";
import { petSizeLabel } from "@/utils/petLabels";
import { petCoverUrl } from "@/utils/petImage";

interface IPetCard {
  pet: IPet;
  mode?: "adoption" | "sponsorship";
}

export function PetCard({ pet, mode = "adoption" }: IPetCard) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_4px_24px_rgba(26,46,56,0.12)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_32px_rgba(26,46,56,0.18)] motion-reduce:transition-none motion-reduce:hover:transform-none">
      <Link
        href={`/pets/${pet.id}?from=${mode}`}
        aria-label={`Conhecer ${pet.name}`}
        className="focus-visible:outline-yellow flex h-full flex-col rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div className="relative aspect-4/3 overflow-hidden">
          <Image
            src={petCoverUrl(pet)}
            alt={`Foto de ${pet.name}`}
            fill
            sizes="
              (max-width: 767px) 100vw,
              (max-width: 1279px) 50vw,
              33vw
            "
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-103"
          />
          <span className="bg-dark/70 absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
            {pet.gender === "FEMALE" ? "Fêmea" : "Macho"}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <h3 className="text-dark text-3xl leading-tight font-black">
            {pet.name}
          </h3>

          <div
            className="-mt-2 flex flex-wrap gap-2"
            aria-label="Características"
          >
            <Tag variant="blue">{calculatePetAge(pet.birthDate)}</Tag>
            {pet.size && <Tag variant="yellow">{petSizeLabel(pet.size)}</Tag>}
            {pet.needsSponsorship && (
              <Tag variant="blue">
                <Heart aria-hidden="true" size={13} fill="currentColor" />
                Apadrinhamento
              </Tag>
            )}
          </div>

          {pet.description && (
            <p className="text-muted line-clamp-2 text-sm leading-relaxed">
              {pet.description}
            </p>
          )}

          <span className="bg-dark text-yellow mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold">
            Conhecer {pet.name}
            <MoveRight aria-hidden="true" size={18} />
          </span>
        </div>
      </Link>
    </article>
  );
}
