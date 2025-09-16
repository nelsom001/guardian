import Topper, { TopperType } from "../components/js/carousel/carousel";
import Form from "../components/js/form/form";
import Keys, {
  Numbers,
  Reasons,
  Testimonies,
} from "../components/js/utilities/utilities";

export default function Page() {
  const topper: TopperType = {
    img: "/assets/star.jpg",
    title: "Recover What’s Rightfully Yours",
    text: "We are dedicated to helping victims of online scams and fraudulent schemes reclaim their stolen digital assets. Through a transparent, legal, and confidential process, our experts provide the guidance and support you need to recover your funds and restore peace of mind.",
    links: [
      { text: "Report Scam", url: "/contact" },
      { text: "About us", url: "/about" },
    ],
  };

  return (
    <div>
      <Topper data={topper} />
      <Keys />
      <Reasons />
      <Form />
      <Numbers />
      <Testimonies />
    </div>
  );
}
