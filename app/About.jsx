import React from "react";
import styles from "./About.module.css";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h1 className={styles.title}>About Tone Pursuit</h1>
        <p className={styles.subtitle}>
          Where passion for guitar meets community
        </p>
      </div>

      <section className={styles.content}>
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
              Hi, I'm Sakis Staikos, and guitar has been my lifelong companion.
              From picking up my first guitar as a child to spending the last 15
              years teaching and mentoring guitarists of all levels, music has
              shaped every aspect of my life.
            </p>
            <p className={styles.paragraph}>
              As a guitar tutor, I've had the privilege of watching many
              students discover their own voice through the instrument. There's
              nothing quite like seeing someone's eyes light up when they nail
              that challenging riff or finally understand a concept they've been
              wrestling with.
            </p>
            <p className={styles.paragraph}>
              But teaching isn't just about technique—it's about sharing the
              passion, the culture, and the endless journey of discovery that
              comes with being a guitarist.
            </p>
          </div>
        </div>

        <div className={styles.missionSection}>
          <h2 className={styles.sectionTitle}>The Tone Pursuit Vision</h2>
          <p className={styles.paragraph}>
            Tone Pursuit was born from a simple belief: guitarists deserve
            honest, in-depth information about the gear that shapes their sound,
            and they deserve a community where they can learn, share, and grow
            together.
          </p>
          <p className={styles.paragraph}>
            This isn't just another gear review site. This is a space where
            students and musicians can connect, exchange ideas, ask questions,
            and support each other on their musical journeys. Whether you're
            just starting out or you've been playing for decades, there's a
            place for you here.
          </p>

          <div className={styles.pillars}>
            <div className={styles.pillar}>
              <h3 className={styles.pillarTitle}>Deep Dives</h3>
              <p className={styles.pillarText}>
                No superficial overviews. We explore gear with the depth and
                detail you need to make informed decisions.
              </p>
            </div>
            <div className={styles.pillar}>
              <h3 className={styles.pillarTitle}>Honest Reviews</h3>
              <p className={styles.pillarText}>
                Real opinions from real players. No sponsorships, no bias—just
                straight talk about what works and what doesn't.
              </p>
            </div>
            <div className={styles.pillar}>
              <h3 className={styles.pillarTitle}>Community First</h3>
              <p className={styles.pillarText}>
                Building a space where students and musicians can connect, learn
                from each other, and grow together.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.joinSection}>
          <h2 className={styles.sectionTitle}>Join the Community</h2>
          <p className={styles.paragraph}>
            Whether you're searching for your first guitar, hunting for that
            perfect pedal, or looking to connect with fellow musicians, Tone
            Pursuit is here for you. Share your experiences, ask questions, and
            be part of a community that lives and breathes guitar.
          </p>
          <p className={styles.paragraph}>
            Let's plug in, turn up, and geek out together.
          </p>
          <div className={styles.ctaContainer}>
            <Link href="/posts" className={styles.ctaButton}>
              Explore Our Content
            </Link>
            <Link
              href="mailto:drososstaikos@yahoo.gr"
              className={styles.ctaButtonSecondary}
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
