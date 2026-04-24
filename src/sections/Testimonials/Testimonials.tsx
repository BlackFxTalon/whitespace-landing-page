/* eslint-disable @next/next/no-img-element */

import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import { testimonials } from "@/data/landing";
import styles from "./Testimonials.module.scss";

export function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <Container className={styles.inner}>
        <div className={styles.titleWrap}>
          <h2 id="testimonials-title">What Our Clients Says</h2>
          <img
            className={styles.brush}
            src={figmaAssets.testimonialsBrush}
            alt=""
            aria-hidden="true"
          />
        </div>
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <article
              className={testimonial.highlighted ? styles.cardBlue : styles.card}
              key={`${testimonial.name}-${testimonial.avatar}`}
            >
              <div className={styles.quoteBlock}>
                <img
                  className={styles.quoteMark}
                  src={testimonial.highlighted ? figmaAssets.quoteMarkHighlighted : figmaAssets.quoteMark}
                  alt=""
                  aria-hidden="true"
                />
                <p className={styles.quote}>{testimonial.quote}</p>
              </div>
              <div className={styles.person}>
                <img className={styles.avatar} src={testimonial.avatar} alt={testimonial.name} />
                <div>
                  <h3>{testimonial.name}</h3>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <img className={styles.slider} src={figmaAssets.testimonialsSlider} alt="" aria-hidden="true" />
      </Container>
    </section>
  );
}
