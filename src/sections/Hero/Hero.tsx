import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import styles from "./Hero.module.scss";

export function Hero() {
  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        <div className={styles.content}>
          <h1>
            Get More Done with
            <br />
            whitepace
          </h1>
          <p className={styles.lead}>
            Project management software that enables your teams to collaborate, plan, analyze and
            manage everyday tasks
          </p>
          <Button className={styles.button} href="#try">
            Try Whitepace free
          </Button>
        </div>
        <div className={styles.visual} aria-hidden="true" />
      </Container>
    </section>
  );
}
