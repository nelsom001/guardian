"use client";
import Link from "next/link";
import styles from "./footer.module.scss";

import { COMPANYNAME } from "@/app/components/js/config";
import Image from "next/image";
import { FaStar } from "react-icons/fa6";
interface Link {
  name: string;
  link: string;
}

const Footer: React.FC = () => {
  const links: Link[] = [
    {
      name: "About Us",
      link: "/about",
    },
    {
      link: "/services",
      name: "Services",
    },
    {
      link: "/how_it_works",
      name: "How It Works",
    },
    {
      link: "/success_stories",
      name: "Success Stories",
    },
    {
      link: "/contact",
      name: "Contact",
    },

    { name: "Privacy Policy", link: "/privacy" },
    { name: "Terms & Conditions", link: "/terms" },
  ];
  const date = new Date();
  return (
    <footer className={styles.box}>
      <div className={styles.footer}>
        <div className={styles.left}>
          <div className={styles.image}>
            <Image src={"/banner.png"} alt="Logo" fill />
          </div>
          <p>{`Recognised globally for recovering funds lost to online scams and fraud. We follow a transparent, legal, and confidential process that empowers victims to reclaim their assets with confidence.`}</p>
          <div className={styles.stars}>
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
        </div>
        <div className={styles.right}>
          <div>
            {links.map((subLink, index) => {
              return (
                <Link href={subLink.link} key={index}>
                  {subLink.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <div className={styles.end}>
        <span>{`Copyright © ${date.getFullYear()} ${COMPANYNAME}.`}</span>
      </div>
    </footer>
  );
};

export default Footer;
