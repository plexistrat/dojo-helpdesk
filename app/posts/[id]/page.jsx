import { notFound } from "next/navigation";
import postsData from "@/data/posts.json";
import styles from "./PostDetails.module.css";

export default async function PostDetails({ params }) {
  const { id } = await params; // ✅ unwrap params

  const post = postsData.posts.find((p) => String(p.id) === String(id));

  if (!post) {
    notFound();
  }

  return (
    <main className={styles.main}>
      <article className={styles.article}>
        <header className={styles.header}>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <span className={styles.category}>{post.category}</span>
            <span className={styles.author}>By {post.author}</span>
            <span className={styles.readTime}>{post.read_time}</span>
          </div>
        </header>

        <div className={styles.content}>
          <p className={styles.excerpt}>{post.excerpt}</p>
          <div className={styles.body}>{post.body}</div>
        </div>
      </article>
    </main>
  );
}
