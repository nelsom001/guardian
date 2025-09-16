import Topper, { TopperType } from "@/app/components/js/carousel/carousel";
import type { Metadata } from "next";
import Body from "./body";

export const metadata: Metadata = {
  title: "Our Services | Guardian Global Asset Recovery",
  description:
    "Explore the range of services offered by Guardian Global Asset Recovery. We specialise in recovering stolen digital assets, combating online scams, and providing victims with expert guidance and support.",
};

export default function Page() {
  const topper: TopperType = {
    title: "Our Services",
    text: "We provide tailored solutions to help victims of scams and fraud reclaim their assets. Our expert team combines legal, technical, and investigative approaches to deliver effective recovery services worldwide.",
    links: [
      { url: "/contact", text: "Report Scam" },
      { url: "/about", text: "About Us" },
    ],
  };

  return (
    <>
      <Topper data={topper} />
      <Body />
    </>
  );
}
