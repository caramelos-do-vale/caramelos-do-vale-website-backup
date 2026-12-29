export type PetGender = "MALE" | "FEMALE";

export type PetSize = "SMALL" | "MEDIUM" | "LARGE";

/** Only these statuses are public. */
export type PetStatus = "AVAILABLE" | "ADOPTED";

export interface IPetBehaviour {
  id: string;
  name: string;
}

export interface IPetImage {
  id: string;
  url: string;
  position: number;
  isCover: boolean;
}

export interface IPetTutorship {
  id: string;
  whatsappGroupUrl: string | null;
  /** null when the pair ended (the other pet died, was deleted or left the program). */
  otherPet: {
    id: string;
    name: string;
    adoptionName: string | null;
  } | null;
}

/** GET /public/pets item: the public DTO, nothing else. */
export interface IPet {
  id: string;
  name: string;
  adoptionName: string | null;
  gender: PetGender | null;
  size: PetSize | null;
  status: PetStatus | null;
  birthDate: string | null;
  castrated: boolean | null;
  description: string | null;
  needsSponsorship: boolean | null;
  canRetire: boolean | null;
  createdAt: string;
  behaviours: IPetBehaviour[];
  tutorship: IPetTutorship | null;
  coverImage: IPetImage | null;
  gallery: IPetImage[];
}

export interface PetsMeta {
  page: number;
  limit: number;
  total: number;
}

export interface PetsResponse {
  data: IPet[];
  meta: PetsMeta;
}
