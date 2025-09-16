import Image from "next/image";
import styles from "./styles.module.scss";

import { Numbers, Reasons } from "@/app/components/js/utilities/utilities";

export default function Body() {
  const staff: {
    name: string;
    position: string;
    desc: string;
    image: string;
  }[] = [
    {
      desc: `Former FBI financial crimes investigator with 20+ years experience in fraud detection and asset recovery.`,
      image: `/assets/staff/founder.jpg`,
      name: `David Mitchell`,
      position: `Founder & CEO`,
    },
    {
      desc: `Cybersecurity expert specializing in blockchain analysis and cryptocurrency tracing with 15+ years experience.`,
      image: `/assets/staff/cto.jpg`,
      name: `Sarah Chen`,
      position: `Chief Technology Officer`,
    },
    {
      desc: `International law specialist focusing on cross-border asset recovery and financial crime litigation.`,
      image: `/assets/staff/ld.webp`,
      name: `Robert Williams`,
      position: `Legal Director`,
    },
  ];
  return (
    <div className={styles.main}>
      <Numbers />
      <div className={styles.diff}>
        <div className={styles.top}>
          <h1>{`Our Story`}</h1>
          <p>{`Global Asset Recovery Group was founded with a singular mission: to help victims of financial fraud reclaim their stolen assets and rebuild their financial security.`}</p>
          <p>{`Our founders, seasoned professionals with backgrounds in financial investigation, cybersecurity, and legal recovery, recognized the growing need for specialized services in the rapidly evolving world of online fraud.`}</p>
          <p>{`Since our inception, we have successfully recovered over $25 million in stolen funds for more than 1,000 clients worldwide, establishing ourselves as the premier asset recovery firm in the industry.`}</p>
        </div>
        <div className={styles.top}>
          <h1>{`Our Mission`}</h1>
          <p>{`To provide world-class asset recovery services that restore financial security to fraud victims while maintaining the highest standards of professionalism, transparency, and ethical conduct.`}</p>
        </div>
      </div>
      <Reasons />
      <div className={styles.diff}>
        <div className={styles.top}>
          <h1>{`Our Leadership Team`}</h1>
          <p>{`Meet the experienced professionals leading the fight against financial fraud.`}</p>
        </div>
        <div className={styles.staff}>
          {staff.map((e, i) => (
            <div className={styles.item} key={i}>
              <div className={styles.image}>
                <Image src={e.image} alt={e.name} fill />
              </div>
              <p className={styles.name}>{e.name}</p>
              <p className={styles.position}>{e.position}</p>
              <p className={styles.desc}>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
