import Topper, { TopperType } from "@/app/components/js/carousel/carousel";
import type { Metadata } from "next";
import Body from "./body";

export const metadata: Metadata = {
  title: "Contact Guardian Global Asset Recovery",
  description:
    "Reach out to Guardian Global Asset Recovery for assistance with recovering stolen digital assets, reporting scams, or learning more about our recovery services.",
};

export default function Page() {
  const topper: TopperType = {
    title: "Get in Touch",

    text: "Whether you need help recovering stolen digital assets, want to report a scam, or have questions about our services, the Guardian Global Asset Recovery team is here to assist you. Reach out today and let us help you take the first step toward reclaiming what's yours.",
  };

  return (
    <>
      <Topper data={topper} />
      <Body />
    </>
  );
}
