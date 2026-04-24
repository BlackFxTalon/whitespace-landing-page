/* eslint-disable @next/next/no-img-element */

import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import styles from "./YourWork.module.scss";

export function YourWork() {
  return (
    <section className={styles.section} aria-labelledby="your-work-title">
      <Container className={styles.inner}>
        <div className={styles.titleWrap}>
          <h2 id="your-work-title">Your work, everywhere you are</h2>
          <img className={styles.brush} src={figmaAssets.yourWorkBrush} alt="" aria-hidden="true" />
        </div>
        <p>
          Access your notes from your computer, phone or tablet by synchronising with various
          services, including whitepace, Dropbox and OneDrive. The app is available on Windows,
          macOS, Linux, Android and iOS. A terminal app is also available!
        </p>
        <Button className={styles.button} href="#try">
          Try Taskey
        </Button>
      </Container>
    </section>
  );
}
