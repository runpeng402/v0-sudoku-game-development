import { informationMetadata, SiteInformation } from "@/components/site-information"

export const metadata = informationMetadata("en", "privacy")

export default function Page() {
  return <SiteInformation locale="en" page="privacy" />
}
