"use client";
import styles from "./nav.module.scss";
import Image from "next/image";
import Link from "next/link";

import { COMPANYNAME } from "../config";

import { IoCloseSharp } from "react-icons/io5";

import { useEffect, useState } from "react";
import { CiMenuFries } from "react-icons/ci";

interface LinkType {
  text: string;
  link: string;
}

const Nav = () => {
  const topLinks: LinkType[] = [
    {
      link: "/about",
      text: "About",
    },
    {
      link: "/services",
      text: "Services",
    },
    {
      link: "/how_it_works",
      text: "How It Works",
    },
    {
      link: "/success_stories",
      text: "Success Stories",
    },
    {
      link: "/contact",
      text: "Contact",
    },
  ];

  const [show, setShow] = useState(false);
  useEffect(() => {
    const toggleShow = () => {
      const anchor = document.querySelectorAll("a");

      anchor.forEach((a) => {
        a.addEventListener("click", () => {
          setShow(false);
        });
      });
    };
    return toggleShow();
  }, []);
  return (
    <nav className={styles.nav}>
      <div className={styles.top}>
        <div className={styles.left}>
          <Link href={"/"} className={styles.logo}>
            <Image src={"/banner.png"} fill alt={COMPANYNAME} />
          </Link>
          <span>{"Your Defence Against Digital Scams"}</span>
        </div>
        <div className={styles.menu} onClick={() => setShow(!show)}>
          {!show ? <CiMenuFries /> : <IoCloseSharp />}
        </div>
      </div>
      <div className={`${styles.bottom} ${show ? styles.show : styles.hide}`}>
        <div className={styles.center}>
          {topLinks.map((e, i) => (
            <Link href={e.link} className={styles.link} key={i}>
              <span>{e.text}</span>
            </Link>
          ))}
        </div>
        <div className={styles.right}>
          <Link href={"/contact"} className="action">
            Report a Scam
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
