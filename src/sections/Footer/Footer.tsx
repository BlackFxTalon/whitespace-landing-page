/* eslint-disable @next/next/no-img-element */

import { Container } from "@/components/Container/Container";
import { Button } from "@/components/Button/Button";
import { Logo } from "@/components/Logo/Logo";
import { figmaAssets } from "@/data/figmaAssets";
import { footerColumns, footerMetaLinks, footerSocialLinks } from "@/data/landing";
import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.brand}>
          <Logo />
          <p>
            whitepace was created for the new ways we live and work. We make a better workspace
            around the world
          </p>
        </div>
        {footerColumns.map((column) => (
          <nav className={styles.column} aria-label={column.title} key={column.title}>
            <h2>{column.title}</h2>
            {column.links.map((link, index) => (
              <a
                className={column.title === "Product" && index === 0 ? styles.activeLink : undefined}
                href="#"
                key={link}
              >
                {link}
              </a>
            ))}
          </nav>
        ))}
        <div className={styles.try}>
          <h2>Try It Today</h2>
          <p>Get started for free. Add your whole team as your needs grow.</p>
          <Button className={styles.tryButton} href="#try">
            Start today
          </Button>
        </div>
      </Container>
      <Container className={styles.bottom}>
        <div className={styles.meta}>
          <div className={styles.language}>
            <img src={figmaAssets.footerLanguageIcon} alt="" aria-hidden="true" />
            <span>English</span>
            <img src={figmaAssets.footerLanguageArrow} alt="" aria-hidden="true" />
          </div>
          {footerMetaLinks.map((link) => (
            <a href="#" key={link}>
              {link}
            </a>
          ))}
          <span>&copy;2021 Whitepace LLC.</span>
        </div>
        <div className={styles.socials}>
          {footerSocialLinks.map((social) => (
            <a aria-label={social.label} href={social.href} key={social.label}>
              <img
                src={social.src}
                alt=""
                aria-hidden="true"
                width={social.width}
                height={social.height}
              />
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
