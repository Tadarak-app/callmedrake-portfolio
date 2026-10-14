import { Portfolio } from "@/components/portfolio";
import { StructuredData } from "@/components/structured-data";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata(HOME_TITLE, HOME_DESCRIPTION, "/"),
  title: { absolute: "Call Me Drake - Zohaib Qaiser" }
};

export default function HomePage() {
  return <>
    <StructuredData path="/" title={HOME_TITLE} description={HOME_DESCRIPTION} />
    <Portfolio initialView="home" />
  </>;
}
