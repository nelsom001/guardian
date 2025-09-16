import styles from "./styles.module.scss";
import { BsClock, BsShieldCheck } from "react-icons/bs";
import { HiLockClosed } from "react-icons/hi";
import { FaUserGroup } from "react-icons/fa6";
import { GoShieldCheck } from "react-icons/go";
import { IoLocationSharp, IoLockClosed, IoLogoWhatsapp } from "react-icons/io5";
import { BiCheckCircle } from "react-icons/bi";
import { IconType } from "react-icons";
import { EMAIL, HQ, HQ2, WHATSAPPLINK } from "../config";
import { IoIosMail } from "react-icons/io";
import Link from "next/link";

export default function Keys() {
  const keys = [
    {
      text: "SSL Secured",
      Icon: BsShieldCheck,
    },
    {
      text: "Licensed & Bonded",
      Icon: HiLockClosed,
    },
    {
      text: "1000+ Cases Resolved",
      Icon: FaUserGroup,
    },
    {
      text: "98% Success Rate",
      Icon: BsClock,
    },
  ];
  return (
    <div className={styles.keys}>
      {keys.map((e, i) => (
        <div key={i} className={styles.key}>
          <e.Icon className={styles.icon} />
          <span>{e.text} </span>
        </div>
      ))}
    </div>
  );
}
export function Numbers() {
  const keys: {
    text: string;
    title: string;
  }[] = [
    {
      text: "Success Rate",
      title: "96%",
    },
    {
      text: "Funds Recovered",
      title: "$25M+",
    },
    {
      text: "Cases Resolved",
      title: "1000+",
    },
    {
      text: "Countries Served",
      title: "50+",
    },
  ];
  return (
    <div className={styles.numbers}>
      {keys.map((e, i) => (
        <div key={i} className={styles.item}>
          <span className={styles.title}>{e.title} </span>
          <span>{e.text} </span>
        </div>
      ))}
    </div>
  );
}

export function Reasons() {
  const reasons = [
    {
      title: "Licensed Professionals",
      text: "Our team consists of licensed investigators and financial recovery specialists with years of experience.",
      Icon: GoShieldCheck,
    },
    {
      title: "100% Confidential",
      text: "We maintain strict confidentiality throughout the recovery process and protect your privacy at all times.",
      Icon: IoLockClosed,
    },
    {
      title: "No Recovery, No Fee",
      text: "You only pay when we successfully recover your funds. No upfront fees or hidden charges.",
      Icon: BiCheckCircle,
    },
  ];
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <h1>{`Why Choose Guardian Global Asset Recovery?`}</h1>
        <p>{`Our trusted expertise and clear, confidential process have supported countless victims in reclaiming their stolen digital assets.`}</p>
      </div>
      <div className={styles.reasons}>
        {reasons.map((e, i) => (
          <div key={i} className={styles.reason}>
            <e.Icon className={styles.icon} />
            <p>{e.title}</p>
            <span>{e.text} </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonies() {
  const reasons: { name: string; scamType: string; text: string }[] = [
    {
      name: "Olivia Jones",
      scamType: "Cryptocurrency Scam",
      text: "I lost a huge portion of my savings to a fake crypto exchange. Guardian Global Asset Recovery guided me step by step and helped me recover what I thought was gone forever.",
    },
    {
      name: "Amelia Johnson",
      scamType: "Investment Scam",
      text: "After being lured into a fraudulent investment scheme, I felt hopeless. The team’s professionalism and transparency gave me confidence, and I was able to reclaim my funds.",
    },
    {
      name: "Emma Brown",
      scamType: "Phishing",
      text: "A phishing attack compromised my accounts and drained my wallet. Guardian Global Asset Recovery acted quickly and restored both my assets and peace of mind.",
    },
    {
      name: "Sophia Martinez",
      scamType: "Romance Scam",
      text: "I was embarrassed to admit I’d been scammed, but Guardian Global Asset Recovery treated me with respect and confidentiality. Their support helped me recover both money and dignity.",
    },
    {
      name: "Michael Adams",
      scamType: "Ponzi Scheme",
      text: "When a Ponzi scheme collapsed, I thought my losses were permanent. Thanks to Guardian Global Asset Recovery, I regained not only my funds but also trust in the recovery process.",
    },
    {
      name: "Elijah Wilson",
      scamType: "Identity Theft",
      text: "Having my identity stolen was devastating. The team’s thorough investigation and recovery efforts helped me reclaim control and secure my financial future.",
    },
  ];

  return (
    <div className={styles.testiContainer}>
      <div className={styles.top}>
        <h1>{`What Our Clients Say`}</h1>
        <p>{`The stories of those we’ve helped speak louder than promises. Victims of scams and digital fraud share how Guardian Global Asset Recovery supported them in reclaiming their assets and restoring their confidence.`}</p>
      </div>
      <div className={styles.testimonies}>
        {reasons.map((e, i) => (
          <div key={i} className={styles.testimony}>
            <p>{e.text} </p>
            <div className={styles.person}>
              <p>{e.name}</p>
              <p>{e.scamType}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export function ContactDetails() {
  const reasons: {
    Icon: IconType;
    title: string;
    text: string;
    link: { text: string; url: string };
  }[] = [
    {
      title: `Office Location`,
      text: HQ,
      Icon: IoLocationSharp,
      link: {
        text: `Map`,
        url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          HQ
        )}`,
      },
    },
    {
      title: `Office Location2`,
      text: HQ2,
      Icon: IoLocationSharp,
      link: {
        text: `Map`,
        url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          HQ2
        )}`,
      },
    },
    {
      title: `WhatsApp Chat`,
      text: `Get instant support through WhatsApp for quick questions and case updates.`,
      Icon: IoLogoWhatsapp,
      link: {
        text: `Chat`,
        url: WHATSAPPLINK,
      },
    },
    {
      title: `Email Support`,
      text: EMAIL,
      Icon: IoIosMail,
      link: {
        text: `Email`,
        url: `mailto:${EMAIL}`,
      },
    },
  ];

  return (
    <div className={styles.testiContainer}>
      <div className={styles.top}>
        <h1>{`Need Immediate Assistance?`}</h1>
        <p>{`Our team is available around the clock for urgent cases. Choose the contact method that works best for you.`}</p>
      </div>
      <div className={styles.contacts}>
        {reasons.map((e, i) => (
          <div key={i} className={styles.contact}>
            <e.Icon className={styles.icon} />
            <p className={styles.title}>{e.title}</p>
            <p>{e.text} </p>
            <Link href={e.link.url} className="action" target={"_blank"}>
              {e.link.text}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
