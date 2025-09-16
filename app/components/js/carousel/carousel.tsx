import Image from "next/image";

import styles from "./carousel.module.scss";

import { COMPANYNAME } from "../config";
import Link from "next/link";

export interface TopperType {
  img?: string;
  title: string;
  text: string;
  links?: { text: string; url: string }[];
}
interface TopperProp {
  data: TopperType;
}
export const Topper: React.FC<TopperProp> = ({
  data: { text, title, img, links = [] },
}) => {
  return (
    <div className={styles.topper}>
      {img && (
        <div className={styles.img}>
          <Image src={img} fill alt={COMPANYNAME} />
        </div>
      )}
      <div className={styles.text}>
        <h1>{title}</h1>
        <p>{text}</p>
        {links.length > 0 && (
          <div className={styles.actions}>
            {links.map((e, i) => (
              <Link href={e.url} key={i}>
                {e.text}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Topper;
