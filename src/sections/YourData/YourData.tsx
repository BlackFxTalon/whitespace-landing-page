/* eslint-disable @next/next/no-img-element */

import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import styles from "./YourData.module.scss";

export function YourData() {
  return (
    <section className={styles.section} aria-labelledby="data-title">
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.titleWrap}>
            <h2 id="data-title">100% your data</h2>
            <img className={styles.brush} src={figmaAssets.yourDataBrush} alt="" aria-hidden="true" />
          </div>
          <p>
            The app is open source and your notes are saved to an open format, so you&apos;ll always
            have access to them. Uses End-To-End Encryption (E2EE) to secure your notes and ensure
            no-one but yourself can access them.
          </p>
          <Button className={styles.button} href="#try">
            Read more
          </Button>
        </div>
        <Image
          className={styles.cloud}
          src={figmaAssets.yourDataIllustration}
          alt=""
          width={769}
          height={410}
          aria-hidden="true"
          sizes="(max-width: 900px) 100vw, 681px"
        />
      </Container>
    </section>
  );
}
