import React from "react";
import styles from "./Members.module.css";
import Image from "next/image";

export default function member() {
  return (
    <div className={styles.introSection}>
      <div className={styles.imageContainer}>
        <Image
          src="/images/Kauffman.jpg"
          alt="Sakis Staikos"
          width={400}
          height={400}
          className={styles.profileImage}
        />
      </div>
      <div className={styles.introText}>
        <h2 className={styles.sectionTitle}>Meet Sakis Staikos</h2>
        <p className={styles.paragraph}>
          Hi, I'm Sakis Staikos, and guitar has been my lifelong companion. From
          picking up my first guitar as a child to spending the last 15 years
          teaching and mentoring guitarists of all levels, music has shaped
          every aspect of my life.
        </p>
        <p className={styles.paragraph}>
          As a guitar tutor, I've had the privilege of watching many students
          discover their own voice through the instrument. There's nothing quite
          like seeing someone's eyes light up when they nail that challenging
          riff or finally understand a concept they've been wrestling with.
        </p>
        <p className={styles.paragraph}>
          But teaching isn't just about technique, it's about sharing the
          passion, the culture, and the endless journey of discovery that comes
          with being a guitarist.
        </p>
      </div>
    </div>
  );
}
