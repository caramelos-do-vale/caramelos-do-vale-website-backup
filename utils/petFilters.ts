import { PetGender, PetSize } from "@/type/Pet";

/** Pets list filters, kept in the URL and applied by the server. */
export interface PetsSearchParams {
  search?: string;
  size?: string;
  gender?: string;
  age?: string;
  page?: string;
}

export const PETS_PAGE_SIZE = 12;

export const SIZE_OPTIONS: { label: string; value: PetSize | "" }[] = [
  { label: "Todos", value: "" },
  { label: "Pequeno", value: "SMALL" },
  { label: "Médio", value: "MEDIUM" },
  { label: "Grande", value: "LARGE" },
];

export const GENDER_OPTIONS: { label: string; value: PetGender | "" }[] = [
  { label: "Todos", value: "" },
  { label: "Fêmea", value: "FEMALE" },
  { label: "Macho", value: "MALE" },
];

const MAX_YEARS = 10;

/** Same age labels the cards show, as fixed options so they work across pages. */
export const AGE_OPTIONS: { label: string; value: string }[] = [
  { label: "Todos", value: "" },
  { label: "Menos de 1 ano", value: "0" },
  ...Array.from({ length: MAX_YEARS }, (_, i) => ({
    label: i + 1 === 1 ? "1 ano" : `${i + 1} anos`,
    value: String(i + 1),
  })),
  { label: `Mais de ${MAX_YEARS} anos`, value: `${MAX_YEARS + 1}+` },
];

/** Today in the association's timezone, as YYYY-MM-DD. */
function today(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function shift(date: string, years: number, days = 0): string {
  const [y, m, d] = date.split("-").map(Number);
  const result = new Date(Date.UTC(y - years, m - 1, d + days));
  return result.toISOString().slice(0, 10);
}

/**
 * Age in whole years → inclusive birth date range. "N anos" means born after the day N+1
 * years ago and on or before the day N years ago.
 */
export function ageToBirthDateRange(age?: string): {
  birthDateFrom?: string;
  birthDateTo?: string;
} {
  if (!age) return {};
  const now = today();
  if (age.endsWith("+"))
    return { birthDateTo: shift(now, Number(age.slice(0, -1))) };
  const years = Number(age);
  if (!Number.isInteger(years) || years < 0 || years > MAX_YEARS) return {};
  return {
    birthDateFrom: shift(now, years + 1, 1),
    ...(years > 0 && { birthDateTo: shift(now, years) }),
  };
}

export function isPetSize(value?: string): value is PetSize {
  return SIZE_OPTIONS.some((o) => o.value && o.value === value);
}

export function isPetGender(value?: string): value is PetGender {
  return GENDER_OPTIONS.some((o) => o.value && o.value === value);
}
