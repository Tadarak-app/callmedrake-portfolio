import { Portfolio } from "@/components/portfolio";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";

const title = 'Zohaib Qaiser ("Drake") — Contact | Call Me Drake';
const description = "Contact Zohaib Qaiser in Lahore about independent software development, international policy research, Model United Nations, Tadarak, and collaborative projects.";

export const metadata = pageMetadata(title, description, "/contact");

export default function ContactPage() {
  return <>
    <StructuredData path="/contact" title={title} description={description} />
    <Portfolio initialView="contact" />
  </>;
}
