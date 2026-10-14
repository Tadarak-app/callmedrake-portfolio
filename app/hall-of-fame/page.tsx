import { Portfolio } from "@/components/portfolio";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";

const title = 'Zohaib Qaiser ("Drake") — Hall of Fame & the Name Drake | Call Me Drake';
const description = "Explore the maritime and exploration figures who inspire Zohaib Qaiser: Sultan Mehmed the Conqueror, Sir Francis Drake, Oruç Reis, and Hayreddin Barbarossa.";

export const metadata = pageMetadata(title, description, "/hall-of-fame");

export default function HallOfFamePage() {
  return <>
    <StructuredData path="/hall-of-fame" title={title} description={description} />
    <Portfolio initialView="hall" />
  </>;
}
