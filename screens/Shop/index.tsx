import { CTABanner } from "@/components/layout/CTABanner";
import { PageHero } from "@/components/layout/PageHero";
import { mainInfo } from "@/constants/mainInfo";
import { Suspense } from "react";
import { ProductsContent } from "./ProductContent";
import { ShopSkeleton } from "@/components/layout/Skeleton/ShopSkeleton";

interface IShopPage {
  searchParams: {
    search?: string;
    typeId?: string;
  };
}

export function ShopPage({ searchParams }: IShopPage) {
  return (
    <>
      <PageHero
        variant="dark"
        details={
          <span
            aria-hidden="true"
            className="blob-1 bg-yellow absolute -top-16 -right-16 h-80 w-80 opacity-10"
          ></span>
        }
        tag="Lojinha"
        title={
          <>
            Leve a <span className="text-yellow">Caramelos</span> com você
          </>
        }
        description="Produtos que apoiam o trabalho da organização. Ao comprar, você ajuda diretamente nos cuidados dos nossos animais."
      />
      {/* Not keyed by the filters: a filter change keeps the filters mounted and only
          the results show a skeleton (see ProductsSection). */}
      <Suspense fallback={<ShopSkeleton />}>
        <ProductsContent searchParams={searchParams} />
      </Suspense>
      <CTABanner
        variant="primary"
        title="Como comprar?"
        description="Verifique os itens disponíveis e entre em contato pelo nosso WhatsApp para realizar o pedido. Entrega e retirada conforme combinado."
        ctaList={[
          {
            label: "Pedir pelo WhatsApp",
            href: mainInfo.whatsapp,
            external: true,
          },
        ]}
      />
    </>
  );
}
