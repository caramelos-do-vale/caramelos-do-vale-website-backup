import { PetSize } from "@/type/Pet";

const SIZE_LABELS: Record<PetSize, string> = {
  SMALL: "Pequeno",
  MEDIUM: "Médio",
  LARGE: "Grande",
};

export function petSizeLabel(size: PetSize | null | undefined): string | null {
  return size ? SIZE_LABELS[size] : null;
}
