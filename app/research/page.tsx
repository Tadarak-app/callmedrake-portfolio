import { Portfolio } from "@/components/portfolio";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";

const title = 'Zohaib Qaiser ("Drake") — Policy Research Library | Call Me Drake';
const description = "Read Zohaib Qaiser's published policy papers and research briefs on disaster risk reduction, human rights, maritime law, youth, peace, and human security.";

export const metadata = pageMetadata(title, description, "/research");

export default function ResearchPage() {
  return <>
    <StructuredData path="/research" title={title} description={description} />
    <Portfolio initialView="legal" />
  </>;
}
