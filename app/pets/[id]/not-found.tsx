import { Container } from "@/components/layout/Container";
import { EmptyState } from "@/components/layout/EmptyState";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function PetNotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 py-16">
      <EmptyState
        icon="🐾"
        title="Pet não encontrado"
        description="Não encontramos o pet que você está procurando. Ele pode ter sido adotado ou removido."
      />
      <ButtonLink href="/pets" variant="secondary">
        Ver pets disponíveis
      </ButtonLink>
    </Container>
  );
}
