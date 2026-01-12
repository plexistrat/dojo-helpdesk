import React, { Suspense } from "react";
import PostsList from "./PostsList";
import Loading from "../loading";
import styles from "./Posts.module.css";

export default function Posts() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.header}>
          <h2 className={styles.title}>Posts</h2>
          <p className={styles.description}>View all the posts.</p>
        </div>
      </nav>
      <Suspense fallback={<Loading />}>
        <PostsList />
      </Suspense>
    </div>
  );
}
