import { Portfolio } from "@/components/portfolio";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";

const title = "Drake Qaiser | Articles & Policy Research by Zohaib Qaiser";
const description = "Articles and policy research by Zohaib Qaiser, also known as Drake Qaiser. Read work on youth employment, tax policy, diplomacy, maritime law, and human security.";

export const metadata = pageMetadata(title, description, "/research");

export default function ResearchPage() {
  return <>
    <StructuredData path="/research" title={title} description={description} />
    <Portfolio initialView="legal" />
  </>;
}
