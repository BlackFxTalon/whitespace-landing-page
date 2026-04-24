/* eslint-disable @next/next/no-img-element */

import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import styles from "./Customize.module.scss";

export function Customize() {
  return (
    <section className={styles.section} aria-labelledby="customize-title">
      <Container className={styles.inner}>
        <div className={styles.visual} aria-hidden="true" />
        <div className={styles.copy}>
          <div className={styles.titleWrap}>
            <h2 id="customize-title">
              Customise it to
              <br />
              your needs
            </h2>
            <img className={styles.brush} src={figmaAssets.customizeBrush} alt="" aria-hidden="true" />
          </div>
          <p>
            Customise the app with plugins, custom themes and multiple text editors (Rich Text or
            Markdown). Or create your own scripts and plugins using the Extension API.
          </p>
          <Button className={styles.button} href="#try">
            {"Let's Go"}
          </Button>
        </div>
      </Container>
    </section>
  );
}
