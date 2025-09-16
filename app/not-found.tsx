import Link from "next/link";

import styles from "./notfound.module.scss";

export default function NotFound() {
  return (
    <div>
      <div className={styles.main}>
        <h1>This link is no longer available</h1>
        <Link href={"/"} className="action">
          Back Home
        </Link>
      </div>
    </div>
  );
}
