/* eslint-disable @next/next/no-img-element */

import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import styles from "./UseAsExtension.module.scss";

export function UseAsExtension() {
  return (
    <section className={styles.section} aria-labelledby="extension-title">
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.titleWrap}>
            <h2 id="extension-title">Use as Extension</h2>
            <img className={styles.brush} src={figmaAssets.extensionBrush} alt="" aria-hidden="true" />
          </div>
          <p>
            Use the web clipper extension, available on Chrome and Firefox, to save web pages or
            take screenshots as notes.
          </p>
          <Button className={styles.button} href="#try">
            {"Let's Go"}
          </Button>
        </div>
        <div className={styles.visual} aria-hidden="true" />
      </Container>
    </section>
  );
}
