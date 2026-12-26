import { ShopPage } from "@/screens/Shop";

interface ShopRouteProps {
  searchParams: Promise<{
    search?: string;
    typeId?: string;
  }>;
}

export default async function Shop({ searchParams }: ShopRouteProps) {
  const params = await searchParams;

  return <ShopPage searchParams={params} />;
}
