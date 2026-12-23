import { informationMetadata, SiteInformation } from "@/components/site-information"

export const metadata = informationMetadata("zh", "privacy")

export default function Page() {
  return <SiteInformation locale="zh" page="privacy" />
}
