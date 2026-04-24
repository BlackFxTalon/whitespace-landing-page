import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { Logo } from "@/components/Logo/Logo";
import { navItems } from "@/data/landing";
import styles from "./Header.module.scss";

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Logo />
        <nav className={styles.nav} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              <span>{item.label}</span>
              {item.hasMenu ? <span className={styles.caret} aria-hidden="true" /> : null}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <Button className={styles.loginButton} href="#login" variant="secondary" arrow={false}>
            Login
          </Button>
          <Button className={styles.trialButton} href="#try">
            Try Whitepace free
          </Button>
        </div>
        <button className={styles.menuButton} type="button" aria-label="Open navigation menu">
          <span />
          <span />
          <span />
        </button>
      </Container>
    </header>
  );
}
