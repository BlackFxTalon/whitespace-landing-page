import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import styles from "./Apps.module.scss";

export function Apps() {
  return (
    <section className={styles.section} id="resources" aria-labelledby="apps-title">
      <Container className={styles.inner}>
        <Image
          className={styles.network}
          src={figmaAssets.appsIllustration}
          alt=""
          width={582}
          height={471}
          aria-hidden="true"
          sizes="(max-width: 900px) 100vw, 582px"
        />
        <div className={styles.copy}>
          <h2 id="apps-title">Work with Your Favorite Apps Using whitepace</h2>
          <p>
            Whitepace teams up with your favorite software. Integrate with over 1000+ apps with
            Zapier to have all the tools you need for your project success.
          </p>
          <Button className={styles.button} href="#try">
            Read more
          </Button>
        </div>
      </Container>
    </section>
  );
}
