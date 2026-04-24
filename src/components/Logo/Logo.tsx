import Link from "next/link";
import Image from "next/image";
import { figmaAssets } from "@/data/figmaAssets";
import styles from "./Logo.module.scss";

export function Logo() {
  return (
    <Link className={styles.logo} href="/" aria-label="Whitepace home">
      <Image
        className={styles.mark}
        src={figmaAssets.logoMark}
        alt=""
        width={37}
        height={29}
        aria-hidden="true"
      />
      <span>whitepace</span>
    </Link>
  );
}
