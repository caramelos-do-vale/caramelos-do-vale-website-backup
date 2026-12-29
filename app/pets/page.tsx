import { PetsPage } from "@/screens/Pets";
import { PetsSearchParams } from "@/utils/petFilters";

interface PetsRouteProps {
  searchParams: Promise<PetsSearchParams>;
}

export default async function Pets({ searchParams }: PetsRouteProps) {
  const params = await searchParams;

  return <PetsPage searchParams={params} />;
}
