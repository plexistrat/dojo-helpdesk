import React from "react";
import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

const WhoWeAre = () => {
  const team = [
    {
      id: 1,
      name: "Sakis Staikos",
      role: "Guitar Player, Tutor and Developer",
      experience: "15 years",
      specialty: "Passionate about guitar sound and gear",
      image: "/images/mainPhoto.jpg",
    },
    {
      id: 2,
      name: "Vagelis Simintzis",
      role: "Guitar Player & Tutor",
      experience: "20 years",
      specialty: "Classical and electric guitar",
      image: "/api/placeholder/300/300",
    },
  ];

  return (
    <section className={styles.whoWeAre}>
      <div className={styles.container}>
        <h2 className={styles.title}>Who We Are</h2>
        <p className={styles.subtitle}>
          Meet the passionate musicians behind Tone Pursuit
        </p>
        <Link style={{ textDecorationLine: "none" }} href="/whoWeAre/members/">
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.memberCard}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={320}
                    className={styles.memberImage}
                  />
                </div>
                <div className={styles.memberInfo}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                  <div className={styles.experienceBadge}>
                    {member.experience} of experience
                  </div>
                  <p className={styles.memberSpecialty}>{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </Link>
      </div>
    </section>
  );
};

export default WhoWeAre;
