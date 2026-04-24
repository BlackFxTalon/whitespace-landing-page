/* eslint-disable @next/next/no-img-element */

import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import { sponsorLogos } from "@/data/landing";
import styles from "./Sponsors.module.scss";

export function Sponsors() {
  return (
    <section className={styles.section} aria-labelledby="sponsors-title">
      <Container className={styles.inner}>
        <div className={styles.titleWrap}>
          <h2 id="sponsors-title">Our sponsors</h2>
          <img className={styles.brush} src={figmaAssets.sponsorsBrush} alt="" aria-hidden="true" />
        </div>
        <div className={styles.logos}>
          {sponsorLogos.map((sponsor) => (
            <img
              key={sponsor.name}
              src={sponsor.src}
              alt={sponsor.name}
              width={sponsor.width}
              height={sponsor.height}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
