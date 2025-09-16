import { IconType } from "react-icons";
import styles from "./styles.module.scss";
import {
  FaPhoneAlt,
  FaSearch,
  FaBalanceScale,
  FaCheckCircle,
} from "react-icons/fa";
import { GrGroup, GrTechnology } from "react-icons/gr";
import { FaCheckDouble, FaRegClock } from "react-icons/fa6";
import { MdOutlineNextPlan } from "react-icons/md";

export default function Body() {
  const steps: {
    step: number;
    Icon: IconType;
    title: string;
    timeline: string;
    desc: string;
    whatWeWillDo: string[];
  }[] = [
    {
      step: 1,
      Icon: FaPhoneAlt,
      title: "Initial Consultation",
      timeline: "30-60 minutes",
      desc: "We begin with a confidential consultation to understand your case and gather essential details about the scam or fraud you experienced.",
      whatWeWillDo: [
        "Listen to your account of the incident",
        "Collect evidence such as receipts, emails, or messages",
        "Identify the type of scam",
        "Assess the potential recovery path",
        "Provide initial guidance on next steps",
      ],
    },
    {
      step: 2,
      Icon: FaSearch,
      title: "Investigation & Case Building",
      timeline: "Day 2–5",
      desc: "Our team conducts a thorough investigation, tracing transactions and gathering data to build a strong case for recovery.",
      whatWeWillDo: [
        "Analyse transaction records",
        "Trace stolen digital assets",
        "Identify scammers’ digital footprints",
        "Collaborate with financial and technical experts",
        "Prepare case documentation",
      ],
    },
    {
      step: 3,
      Icon: FaBalanceScale,
      title: "Legal & Recovery Action",
      timeline: "Week 2–4",
      desc: "We initiate legal or recovery proceedings, working with regulators, financial institutions, and law enforcement when necessary.",
      whatWeWillDo: [
        "Engage relevant legal authorities",
        "Communicate with banks and payment providers",
        "File necessary legal claims or reports",
        "Pursue digital asset recovery through technical channels",
        "Keep you updated on progress",
      ],
    },
    {
      step: 4,
      Icon: FaCheckCircle,
      title: "Resolution & Asset Return",
      timeline: "Week 4 onward",
      desc: "Recovered funds or assets are returned securely to you, and we provide post-recovery support to help prevent future scams.",
      whatWeWillDo: [
        "Confirm recovered funds/assets",
        "Transfer assets back to your account",
        "Provide closure on the case",
        "Offer guidance to strengthen security",
        "Support you in moving forward confidently",
      ],
    },
  ];
  const whyDiff: { Icon: IconType; title: string; desc: string }[] = [
    {
      Icon: GrTechnology,
      title: `Advanced Technology`,
      desc: `We use cutting-edge blockchain analysis tools, digital forensics, and AI-powered fraud detection to track stolen assets across multiple platforms and jurisdictions.`,
    },
    {
      Icon: GrGroup,
      title: `Legal Network`,
      desc: `Our global network of legal partners and law enforcement contacts enables us to pursue recovery efforts across international boundaries effectively.`,
    },
    {
      Icon: FaCheckDouble,
      title: `No Recovery, No Fee`,
      desc: `You only pay when we successfully recover your funds. This alignment of interests ensures we're fully committed to achieving the best possible outcome for your case.`,
    },
  ];

  return (
    <div className={styles.main}>
      <div className={styles.steps}>
        {steps.map((e, i) => (
          <div key={i} className={styles.step}>
            <div className={styles.left}>
              <div className={styles.row}>
                <span className={styles.st}>{e.step}</span>
                <div className={styles.col}>
                  <h3>{e.title}</h3>
                  <div className={styles.timeline}>
                    <FaRegClock />
                    <span>{`Timeline: ${e.timeline}`}</span>
                  </div>
                </div>
              </div>
              <p>{e.desc}</p>
              <ul>
                {e.whatWeWillDo.map((e, i) => (
                  <li key={i}>
                    <FaCheckDouble className={styles.check} />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.right}>
              <e.Icon className={styles.icon} />
              <p className={styles.title}>Step {e.step}</p>
              {e.step != steps.length && (
                <MdOutlineNextPlan className={styles.next} />
              )}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.diff}>
        <div className={styles.top}>
          <h1>{`What Makes Our Process Different`}</h1>
          <p>{`Our unique approach combines advanced technology, legal expertise, and international partnerships to maximize recovery success.`}</p>
        </div>
        <div className={styles.grid}>
          {whyDiff.map((e, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.icon}>
                <e.Icon />
              </div>
              <p className={styles.title}>{e.title}</p>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.diff}>
        <div className={styles.top}>
          <h1>{`Recovery Timeline & Expectations`}</h1>
          <p>{`Understanding what to expect during the recovery process helps set realistic expectations and ensures transparency.`}</p>
        </div>
        <div className={styles.columns}>
          {steps.map((e, i) => (
            <div key={i} className={styles.step}>
              <div className={styles.icon}>
                <span>{e.step}</span>
              </div>
              <div className={styles.right}>
                <p className={styles.title}>{`${e.title} (${e.timeline})`}</p>
                <p>{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
