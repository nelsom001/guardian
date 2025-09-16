import { IconType } from "react-icons";
import styles from "./styles.module.scss";
import {
  FaPhoneAlt,
  FaSearch,
  FaBalanceScale,
  FaCheckCircle,
  FaRegCheckCircle,
} from "react-icons/fa";

import { FaRegClock } from "react-icons/fa6";
import {
  FaBitcoin,
  FaHeart,
  FaChartLine,
  FaUsers,
  FaFileInvoiceDollar,
  FaShieldAlt,
} from "react-icons/fa";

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

  const fraudWeHandle: {
    Icon: IconType;
    name: string;
    desc: string;
    exampls: string[];
  }[] = [
    {
      Icon: FaBitcoin,
      name: "Cryptocurrency Scams",
      desc: "Fraudulent schemes involving fake coins, investment platforms, or wallet theft designed to trick victims into losing their digital assets.",
      exampls: [
        "Fake crypto exchanges",
        "Pump-and-dump schemes",
        "Phishing wallet scams",
      ],
    },
    {
      Icon: FaChartLine,
      name: "Investment & Trading Scams",
      desc: "Scams that lure victims with promises of high returns through illegitimate brokers or platforms.",
      exampls: ["Forex scams", "Binary options fraud", "Ponzi schemes"],
    },
    {
      Icon: FaHeart,
      name: "Romance Scams",
      desc: "Fraudsters build online relationships to emotionally manipulate victims into sending money or gifts.",
      exampls: [
        "Dating site scams",
        "Social media romance fraud",
        "Emotional blackmail schemes",
      ],
    },
    {
      Icon: FaUsers,
      name: "Social Media & Impersonation Scams",
      desc: "Criminals use fake profiles or hijack accounts to defraud victims on popular platforms.",
      exampls: [
        "Impersonating public figures",
        "Fake business pages",
        "Giveaway scams",
      ],
    },
    {
      Icon: FaFileInvoiceDollar,
      name: "Phishing & Online Fraud",
      desc: "Deceptive emails, websites, or messages designed to steal sensitive data and financial details.",
      exampls: ["Bank phishing emails", "Fake login pages", "Malicious links"],
    },
    {
      Icon: FaShieldAlt,
      name: "Advance Fee & Lottery Scams",
      desc: "Victims are promised large rewards or inheritances but must pay upfront fees to access them.",
      exampls: [
        "Fake inheritance offers",
        "Lottery win scams",
        "Advance payment fraud",
      ],
    },
  ];

  return (
    <div className={styles.main}>
      <div className={styles.diff}>
        <div className={styles.top}>
          <h1>{`Our Recovery Process`}</h1>
          <p>{`We use a holistic strategy that blends expert investigation, legal measures, and global collaboration to achieve the best possible recovery outcomes.`}</p>
        </div>
        <div className={styles.steps}>
          {steps.map((e, i) => (
            <div key={i} className={styles.step}>
              <div className={styles.right}>
                <e.Icon className={styles.icon} />
              </div>
              <div className={styles.left}>
                <div className={styles.row}>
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
                      <FaRegCheckCircle className={styles.check} />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.diff}>
        <div className={styles.top}>
          <h1>{`Types of Fraud We Handle`}</h1>
          <p>{`Our expertise covers a wide range of fraud types, from cryptocurrency scams to sophisticated investment schemes.`}</p>
        </div>
        <div className={styles.steps}>
          {fraudWeHandle.map((e, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.left}>
                <div className={styles.row}>
                  <div className={styles.col}>
                    <h3>{e.name}</h3>
                  </div>
                </div>
                <p>{e.desc}</p>
                <p>{`Common examples : `}</p>
                <div className={styles.examples}>
                  {e.exampls.map((e, i) => (
                    <span key={i}>{e}</span>
                  ))}
                </div>
              </div>
              <div className={styles.right}>
                <e.Icon className={styles.icon} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
