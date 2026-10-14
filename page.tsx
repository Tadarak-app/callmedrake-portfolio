import { Portfolio } from "@/components/portfolio";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";

const title = "Services I offer — Drake Digital Labs | Call Me Drake";
const description = "Explore custom portfolio command centers, event and institutional registration portals, e-commerce storefronts, and web application and PWA solutions by Zohaib Qaiser.";

export const metadata = pageMetadata(title, description, "/services");

export default function ServicesPage() {
  return <>
    <StructuredData path="/services" title={title} description={description} />
    <Portfolio initialView="services" />
  </>;
}
