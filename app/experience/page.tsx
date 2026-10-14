import { Portfolio } from "@/components/portfolio";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";

const title = 'Zohaib Qaiser ("Drake") — MUN & Global Experience | Call Me Drake';
const description = "Explore Zohaib Qaiser's international Model United Nations experience, diplomacy, youth policy work, and conference record across Lahore, Bonn, New York, Ankara, Dubai, Berlin, and beyond.";

export const metadata = pageMetadata(title, description, "/experience");

export default function ExperiencePage() {
  return <>
    <StructuredData path="/experience" title={title} description={description} />
    <Portfolio initialView="map" />
  </>;
}
