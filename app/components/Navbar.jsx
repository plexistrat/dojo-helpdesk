import Link from "next/link";
import React from "react";
import Image from "next/image";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logoContainer}>
        <Image
          src={"/voltage-central-logo.svg"}
          alt="Voltage Central logo"
          width={70}
          height={70}
          quality={75}
          className={styles.logoImage}
        />
        <h1 className={styles.title}>Tone Pursuit</h1>
      </div>
      <div className={styles.navLinks}>
        <Link href="/" className={styles.link}>
          Homepage
        </Link>
        <Link href="/posts" className={styles.link}>
          Articles
        </Link>
        <Link href="/whoWeAre" className={styles.link}>
          Who We Are
        </Link>
      </div>
    </nav>
  );
}
