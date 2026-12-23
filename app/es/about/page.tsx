import { informationMetadata, SiteInformation } from "@/components/site-information"

export const metadata = informationMetadata("es", "about")

export default function Page() {
  return <SiteInformation locale="es" page="about" />
}
