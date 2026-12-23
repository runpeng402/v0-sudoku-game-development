import { informationMetadata, SiteInformation } from "@/components/site-information"

export const metadata = informationMetadata("zh", "contact")

export default function Page() {
  return <SiteInformation locale="zh" page="contact" />
}
