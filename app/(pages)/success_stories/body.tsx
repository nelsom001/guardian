import Image from "next/image";
import styles from "./styles.module.scss";
import Keys, { Numbers } from "@/app/components/js/utilities/utilities";
import { BiLocationPlus } from "react-icons/bi";
import { FaStar } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";

export default function Body() {
  const stories: {
    name: string;
    address: string;
    amount: number;
    date: string;
    scamType: string;
    desc: string;
    image: string;
    rating: number;
  }[] = [
    {
      name: "Sydney Wallace",
      address: "California, USA",
      amount: 12000,
      date: "March 2024",
      scamType: "Crypto Investment Scam",
      desc: "After losing his savings to a fake crypto platform, Mr. Wallace turned to Guardian Global Asset Recovery. Within weeks, our team traced and recovered his funds, restoring his trust in financial security.",
      image: "/assets/stories/sydney.png",
      rating: 5,
    },
    {
      name: "Emily Carter",
      address: "London, UK",
      amount: 8500,
      date: "June 2024",
      scamType: "Romance Scam",
      desc: "Emily fell victim to a sophisticated online romance scam. Guardian Global Asset Recovery provided confidential and professional support, helping her recover a significant portion of her funds.",
      image: "/assets/stories/emily.webp",
      rating: 4,
    },
    {
      name: "Ava Reynolds",
      address: "London, UK",
      amount: 150000,
      date: "February 2024",
      scamType: "Forex Trading Scam",
      desc: "Ava was misled by a fraudulent forex broker. Our team’s legal expertise ensured she received justice and recovered her hard earned money.",
      image: "/assets/stories/ava.jpg",
      rating: 5,
    },
    {
      name: "Michael Rodriguez",
      address: "New York, USA",
      amount: 32000,
      date: "November 2023",
      scamType: "Ponzi Scheme",
      desc: "Michael invested in what appeared to be a lucrative opportunity, only to discover it was a Ponzi scheme. Guardian Global Asset Recovery successfully reclaimed his lost assets through structured investigation.",
      image: "/assets/stories/michael.jpg",
      rating: 5,
    },

    {
      name: "Oliver Green",
      address: "Sydney, Australia",
      amount: 61000,
      date: "January 2024",
      scamType: "Binary Options Scam",
      desc: "Oliver lost money to a fake binary options broker. Through Guardian Global Asset Recovery’s transparent and diligent process, he was able to recover a large portion of his investment.",
      image: "/assets/stories/oliver.jpg",
      rating: 5,
    },
    {
      name: "Caleb Martin",
      address: "New York, USA",
      amount: 9500,
      date: "May 2024",
      scamType: "Social Media Scam",
      desc: "Mr. Martin was tricked by a scammer posing as a legitimate business on social media. Guardian Global Asset Recovery guided his case with confidentiality and professionalism, leading to a successful recovery.",
      image: "/assets/stories/caleb.jpg",
      rating: 4,
    },
  ];

  return (
    <div className={styles.main}>
      <Keys />
      <div className={styles.container}>
        <div className={styles.top}>
          <h1>Client Success Stories</h1>
          <p>{`Read how we've helped victims from around the world recover millions in stolen funds and rebuild their financial security.`}</p>
        </div>
        <div className={styles.grid}>
          {stories.map((e, i) => {
            return (
              <div className={styles.item} key={i}>
                <div className={styles.row}>
                  <div className={styles.image}>
                    <Image src={e.image} alt="" fill />
                  </div>
                  <div className={styles.col}>
                    <p className={styles.name}>{e.name}</p>
                    <p className={styles.loc}>
                      <BiLocationPlus className={styles.icon} />
                      <span>{e.address}</span>
                    </p>
                    <div className={styles.rating}>
                      {Array.from({ length: e.rating }).map((e, i) => (
                        <FaStar className={styles.rate} key={i} />
                      ))}
                    </div>
                  </div>
                  <span className={styles.colon}>{`”`}</span>
                </div>
                <div className={styles.row}>
                  <p className={styles.amount}>
                    {`$${e.amount.toLocaleString("en-US")}`} Recovered
                  </p>
                  <div className={styles.date}>
                    <FaRegCalendarAlt className={styles.icon} />
                    <span>{e.date}</span>
                  </div>
                </div>
                <div className={styles.scamType}>
                  <p>{e.scamType}</p>
                </div>
                <div className={styles.text}>
                  <p>{e.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Numbers />
    </div>
  );
}
