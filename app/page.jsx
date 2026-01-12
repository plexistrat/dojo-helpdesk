import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";
import Gallery from "./Gallery";
import About from "./About";

export default function Home() {
  return (
    <>
      <div className={styles.body}>
        <div className={styles.bgAccent1}></div>
        <div className={styles.bgAccent2}></div>

        <div className={styles.heroContainer}>
          <div className={styles.logoContainer}>
            <div className={styles.logo}>
              <Image
                src="/voltage-central-logo.svg"
                alt="Voltage Central logo"
                width={120}
                height={120}
                quality={75}
              />
            </div>
            <div className={styles.logoText}>TONE PURSUIT</div>
          </div>

          <div className={styles.heroContent}>
            <h1 className={styles.headline}>
              Plug In.{" "}
              <span className={styles.headlineHighlight}>Turn Up.</span> Geek
              Out.
            </h1>
            <p className={styles.subheadline}>
              Your essential source for deep dives, honest reviews, and hidden
              gems in the world of electric guitar gear. From vintage tube amps
              to cutting-edge multi-effects, we power your tone journey.
            </p>
            <Link href="/posts" className={styles.ctaButton}>
              Explore Latest Reviews
            </Link>
          </div>
        </div>
      </div>
      <About />
      <Gallery />
    </>
  );
}
