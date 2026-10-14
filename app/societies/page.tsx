import { Portfolio } from "@/components/portfolio";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";

const title = 'Zohaib Qaiser ("Drake") — Technology, Football & Esports | Call Me Drake';
const description = "Meet Zohaib Qaiser, Tadarak Founder and CEO, footballer with international trial opportunities, and precision VS Recon marksman. This page brings together his work, sport, and competition.";

export const metadata = pageMetadata(title, description, "/societies");

export default function SocietiesPage() {
  return <>
    <StructuredData path="/societies" title={title} description={description} />
    <Portfolio initialView="societies" />
  </>;
}
