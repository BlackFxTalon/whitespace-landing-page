/* eslint-disable @next/next/no-img-element */

import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { ctaPlatforms } from "@/data/landing";
import styles from "./Cta.module.scss";

export function Cta() {
  return (
    <section className={styles.cta} id="try" aria-labelledby="cta-title">
      <Container className={styles.inner}>
        <h2 id="cta-title">
          Try Whitepace
          <br />
          today
        </h2>
        <p>
          <span>Get started for free.</span>
          <span>Add your whole team as your needs grow.</span>
        </p>
        <Button className={styles.button} href="#pricing">
          Try Taskey free
        </Button>
        <a className={styles.sales} href="mailto:sales@example.com">
          On a big team? Contact sales
        </a>
        <div className={styles.apps} aria-label="Available on Apple, Windows, and Android">
          {ctaPlatforms.map((platform) => (
            <img key={platform.label} src={platform.src} alt={platform.label} />
          ))}
        </div>
      </Container>
    </section>
  );
}
