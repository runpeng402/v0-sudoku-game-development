import { informationMetadata, SiteInformation } from "@/components/site-information"

export const metadata = informationMetadata("zh", "about")

export default function Page() {
  return <SiteInformation locale="zh" page="about" />
}
