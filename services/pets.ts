import { api, ApiError } from "./api";
import { IPet, PetGender, PetSize, PetsResponse, PetStatus } from "@/type/Pet";

export interface ListPetsParams {
  behaviourId?: string[];
  status?: PetStatus[];
  size?: PetSize[];
  gender?: PetGender;
  search?: string;
  sort?: string;
  limit?: number;
  page?: number;
  needsSponsorship?: boolean;
  /** Inclusive birth date range, YYYY-MM-DD. */
  birthDateFrom?: string;
  birthDateTo?: string;
}

/** The backend's maximum page size. */
const MAX_PAGE_SIZE = 100;

export async function getPets(params?: ListPetsParams): Promise<PetsResponse> {
  const searchParams = new URLSearchParams();

  if (params?.behaviourId?.length) {
    searchParams.set("behaviourId", params.behaviourId.join(","));
  }
  if (params?.status?.length)
    searchParams.set("status", params.status.join(","));
  if (params?.size?.length) searchParams.set("size", params.size.join(","));
  if (params?.gender) searchParams.set("gender", params.gender);
  if (params?.search) searchParams.set("search", params.search);
  if (params?.sort) searchParams.set("sort", params.sort);
  if (params?.limit !== undefined)
    searchParams.set("limit", String(params.limit));
  if (params?.page !== undefined) searchParams.set("page", String(params.page));
  if (params?.needsSponsorship !== undefined) {
    searchParams.set("needsSponsorship", String(params.needsSponsorship));
  }
  if (params?.birthDateFrom)
    searchParams.set("birthDateFrom", params.birthDateFrom);
  if (params?.birthDateTo) searchParams.set("birthDateTo", params.birthDateTo);

  const query = searchParams.toString();

  return api<PetsResponse>(`/public/pets${query ? `?${query}` : ""}`);
}

/** Every page, for lists shown whole (sponsorship needs all pets to build the pairs). */
export async function getAllPets(
  params?: Omit<ListPetsParams, "page" | "limit">,
): Promise<IPet[]> {
  const pets: IPet[] = [];
  for (let page = 1; ; page++) {
    const result = await getPets({ ...params, page, limit: MAX_PAGE_SIZE });
    pets.push(...result.data);
    if (!result.data.length || pets.length >= result.meta.total) return pets;
  }
}

/** null when the pet does not exist or is not public. */
export async function getPetById(id: string): Promise<IPet | null> {
  try {
    // Single resources come wrapped in { data } (lists come as { data, meta }).
    const response = await api<{ data: IPet }>(`/public/pets/${id}`);
    return response.data;
  } catch (error) {
    // 400: not a valid id; 404: missing, deleted or not public.
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400)
    ) {
      return null;
    }
    throw error;
  }
}
