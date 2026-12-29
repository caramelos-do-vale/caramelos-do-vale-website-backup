import { SponsorshipPage } from "@/screens/Sponsorship";

// Rendered on each request: the pets and products come from the backend, so the page
// must not be prerendered at build time (the build would depend on the API being up)
// and must not keep showing the data of the last deploy.
export const dynamic = "force-dynamic";

export default function Sponsorship() {
  return <SponsorshipPage />;
}
