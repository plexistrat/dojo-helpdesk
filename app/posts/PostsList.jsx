import Link from "next/link";
import styles from "./PostsList.module.css";

// import data directly
import postsData from "@/data/posts.json";

export default function PostsList() {
  const posts = postsData.posts;

  return (
    <div className={styles.postsGrid}>
      {posts.map((post) => (
        <article key={post.id} className={styles.postCard}>
          <Link href={`/posts/${post.id}`} className={styles.postLink}>
            <h3 className={styles.postTitle}>{post.title}</h3>
            <p className={styles.postExcerpt}>{post.excerpt}</p>
            <div className={styles.postMeta}>
              <span className={styles.author}>By {post.author}</span>
            </div>
          </Link>
        </article>
      ))}

      {posts.length === 0 && (
        <p className={styles.emptyMessage}>There are no more posts.</p>
      )}
    </div>
  );
}
