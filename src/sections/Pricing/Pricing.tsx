/* eslint-disable @next/next/no-img-element */

import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import { pricingPlans } from "@/data/landing";
import styles from "./Pricing.module.scss";

export function Pricing() {
  return (
    <section className={styles.section} id="pricing" aria-labelledby="pricing-title">
      <Container>
        <div className={styles.heading}>
          <div className={styles.titleWrap}>
            <h2 id="pricing-title">Choose Your Plan</h2>
            <img className={styles.brush} src={figmaAssets.pricingBrush} alt="" aria-hidden="true" />
          </div>
          <p>
            Whether you want to get organized, keep your personal life on track, or boost workplace
            productivity, Evernote has the right plan for you.
          </p>
        </div>
        <div className={styles.grid}>
          {pricingPlans.map((plan) => (
            <article
              className={`${styles.card} ${plan.featured ? styles.featured : ""}`}
              key={plan.name}
            >
              <h3>{plan.name}</h3>
              <p className={styles.price}>{plan.price}</p>
              <p className={styles.summary}>{plan.summary}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <img
                      src={plan.featured ? figmaAssets.pricingCheckHighlighted : figmaAssets.pricingCheck}
                      alt=""
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={styles.button}
                href="#try"
                variant={plan.featured ? "primary" : "outline"}
                arrow={false}
              >
                Get Started
              </Button>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
