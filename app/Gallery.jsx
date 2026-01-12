import React from "react";
import styles from "./Gallery.module.css";
import Image from "next/image";

export default function Gallery() {
  return (
    <section className={styles.gallerySection}>
      <div className={styles.galleryContainer}>
        <h2 className={styles.galleryTitle}>Featured Articles</h2>
        <p className={styles.gallerySubtitle}>
          A glimpse into the world of electric guitar equipment
        </p>

        <div className={styles.gallery}>
          <div className={styles.galleryItem}>
            <h2 style={{ textAlign: "center", margin: "0.5rem" }}>
              Type of effect pedals
            </h2>
            <Image
              src="/images/typesOfEffects.jpg"
              alt="Type of effect pedals"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
          </div>
          <div className={styles.galleryItem}>
            <h2 style={{ textAlign: "center", margin: "0.5rem" }}>Tube amps</h2>
            <Image
              src="/images/tubeAmps.jpg"
              alt="tube amps"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
          </div>
          <div className={styles.galleryItem}>
            <h2 style={{ textAlign: "center", margin: "0.5rem" }}>
              Electric guitar picks
            </h2>
            <Image
              src="/images/guitarPick.png"
              alt="Guitar picks"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
          </div>
          <div className={styles.galleryItem}>
            <h2 style={{ textAlign: "center", margin: "0.5rem" }}>
              Guitar strings
            </h2>
            <Image
              src="/images/guitarStrings.jpg"
              alt="Guitar strings"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
          </div>
          <div className={styles.galleryItem}>
            <h2 style={{ textAlign: "center", margin: "0.5rem" }}>
              Overdrive pedals
            </h2>
            <Image
              src="/images/overdrive.jpg"
              alt="Overdrive pedals"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
          </div>
          <div className={styles.galleryItem}>
            <h2 style={{ textAlign: "center", margin: "0.5rem" }}>
              Home recording guitars
            </h2>
            <Image
              src="/images/recordingGuitar.jpg"
              alt="Recording guitars"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
