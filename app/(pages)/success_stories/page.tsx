import Topper, { TopperType } from "@/app/components/js/carousel/carousel";
import type { Metadata } from "next";
import Body from "./body";

export const metadata: Metadata = {
  title: "Success Stories | Guardian Global Asset Recovery",
  description:
    "Read real success stories from victims who trusted Guardian Global Asset Recovery to reclaim their stolen digital assets. Discover how our expertise and transparent process have helped clients worldwide.",
};

export default function Page() {
  const topper: TopperType = {
    title: "Success Stories",
    text: "Discover how Guardian Global Asset Recovery has helped victims worldwide reclaim their stolen assets. These stories reflect our commitment to justice, transparency, and restoring confidence for those affected by scams.",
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
