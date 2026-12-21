import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact Us" };
export default function Page() {
  return (<><PageHero title="Contact us." sub="Questions about plans, volumes or the product? Send us a note." cta={false} />
    <section className="bg-white py-16"><div className="wrap max-w-2xl"><ContactForm /></div></section></>);
}
