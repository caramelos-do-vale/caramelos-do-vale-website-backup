import { IProductType } from "@/type/Product";
import { api } from "./api";

interface ProductTypesResponse {
  data: IProductType[];
}

export async function getProductTypes(): Promise<IProductType[]> {
  const { data } = await api<ProductTypesResponse>("/product-types?limit=100");

  return data;
}
