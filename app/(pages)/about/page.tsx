import Topper, { TopperType } from "@/app/components/js/carousel/carousel";
import type { Metadata } from "next";
import Body from "./body";

export const metadata: Metadata = {
  title: "About Us | Guardian Global Asset Recovery",
  description:
    "Learn about Guardian Global Asset Recovery, a trusted firm dedicated to helping victims of scams reclaim stolen digital assets. Discover our mission, values, and commitment to transparency and justice.",
};

export default function Page() {
  const topper: TopperType = {
    title: "About Us",
    text: "Leading the fight against financial fraud with expertise, integrity, and unwavering commitment to our clients.",
    links: [{ url: "/contact", text: "Report Scam" }],
  };

  return (
    <>
      <Topper data={topper} />

      <Body />
    </>
  );
}
