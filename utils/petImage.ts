import { IPet } from "@/type/Pet";

/** Shown when a pet has no photo. */
export const PET_PLACEHOLDER_IMAGE = "/pet-placeholder.svg";

export function petCoverUrl(pet: Pick<IPet, "coverImage"> | null | undefined) {
  return pet?.coverImage?.url || PET_PLACEHOLDER_IMAGE;
}
