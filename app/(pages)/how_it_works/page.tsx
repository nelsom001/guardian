import Topper, { TopperType } from "@/app/components/js/carousel/carousel";
import type { Metadata } from "next";
import Body from "./body";

export const metadata: Metadata = {
  title: "How It Works | Guardian Global Asset Recovery",
  description:
    "Learn how Guardian Global Asset Recovery helps victims reclaim stolen digital assets. Our clear, step-by-step process ensures transparency, confidentiality, and professional support from start to finish.",
};

export default function Page() {
  const topper: TopperType = {
    title: "How It Works",
    text: "Our process is designed to make asset recovery straightforward and effective. From your first consultation to final resolution, we provide clear guidance, professional expertise, and full transparency every step of the way.",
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
