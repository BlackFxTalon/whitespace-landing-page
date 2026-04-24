/* eslint-disable @next/next/no-img-element */

import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { figmaAssets } from "@/data/figmaAssets";
import { workManagementSections } from "@/data/landing";
import styles from "./WorkManagement.module.scss";

export function WorkManagement() {
  const [project, together] = workManagementSections;

  return (
    <section className={styles.section} id={project.id} aria-labelledby="project-management-title">
      <Container className={styles.stack}>
        <div className={styles.row}>
          <div className={styles.copy}>
            <div className={styles.titleWrap}>
              <h2 id="project-management-title">
                Project
                <br />
                Management
              </h2>
              <img
                className={`${styles.brush} ${styles.projectBrush}`}
                src={figmaAssets.workManagementBrush}
                alt=""
                aria-hidden="true"
              />
            </div>
            <p>{project.description}</p>
            <Button className={styles.button} href="#try">
              {project.action}
            </Button>
          </div>
          <div className={styles.panel} aria-hidden="true" />
        </div>
        <div className={`${styles.row} ${styles.reversed}`} id={together.id}>
          <Image
            className={styles.orbit}
            src={figmaAssets.workTogetherIllustration}
            alt=""
            width={710}
            height={661}
            aria-hidden="true"
            sizes="(max-width: 900px) 100vw, 715px"
          />
          <div className={styles.copy}>
            <div className={styles.titleWrap}>
              <h2>{together.title}</h2>
              <img
                className={`${styles.brush} ${styles.togetherBrush}`}
                src={figmaAssets.workTogetherBrush}
                alt=""
                aria-hidden="true"
              />
            </div>
            <p>{together.description}</p>
            <Button className={styles.button} href="#try">
              {together.action}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
