// "use client";

// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function CreateForm() {
//   const router = useRouter();

//   const [title, setTitle] = useState("");
//   const [body, setBody] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     const newTicket = {
//       title,
//       body,
//       user_email: "drososstaikos@yahoo.gr",
//     };

//     const res = await fetch("http://localhost:4000/posts", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(newPost),
//     });

//     if (res.status === 201) {
//       // router.refresh();
//       router.push("/posts");
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         gap: "0.5rem",
//         width: "50%",
//       }}
//     >
//       <label>
//         <span>Title:</span>
//         <input
//           required
//           type="text"
//           onChange={(e) => setTitle(e.target.value)}
//           value={title}
//           placeholder="Add a title"
//           style={{
//             width: "100%",
//             padding: "0.5rem",
//             borderRadius: "0.25rem",
//             border: "1px solid #ccc",
//           }}
//         />
//       </label>
//       <label>
//         <span>Body:</span>
//         <textarea
//           required
//           onChange={(e) => setBody(e.target.value)}
//           value={body}
//           cols="30"
//           rows="10"
//           placeholder="Add a description"
//           style={{
//             width: "100%",
//             padding: "0.5rem",
//             borderRadius: "0.25rem",
//             border: "1px solid #ccc",
//           }}
//         />
//       </label>

//       <button disabled={isLoading} type="submit">
//         {isLoading && <span>Adding...</span>}
//         {!isLoading && <span>Add Post</span>}
//       </button>
//     </form>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./CreateForm.module.css";

export default function CreateForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);

    const postData = {
      title: formData.get("title"),
      slug: formData.get("slug"),
      excerpt: formData.get("excerpt"),
      body: formData.get("body"),
      category: formData.get("category"),
      tags: formData
        .get("tags")
        .split(",")
        .map((tag) => tag.trim()),
      author: formData.get("author"),
      author_email: formData.get("author_email"),
      published_date: new Date().toISOString(),
      updated_date: new Date().toISOString(),
      featured_image: formData.get("featured_image"),
      read_time: formData.get("read_time"),
      is_featured: formData.get("is_featured") === "on",
      is_published: formData.get("is_published") === "on",
      view_count: 0,
      meta_description: formData.get("meta_description"),
    };

    try {
      const res = await fetch("http://localhost:4000/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      if (res.ok) {
        router.refresh();
        router.push("/posts");
      }
    } catch (error) {
      console.error("Error creating post:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.formTitle}>Create New Post</h2>

      <div className={styles.formGroup}>
        <label htmlFor="title">Title *</label>
        <input
          type="text"
          id="title"
          name="title"
          required
          placeholder="Your First Axe: A Guide to..."
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="slug">Slug *</label>
        <input
          type="text"
          id="slug"
          name="slug"
          required
          placeholder="how-to-choose-your-first-guitar"
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="excerpt">Excerpt *</label>
        <textarea
          id="excerpt"
          name="excerpt"
          rows="3"
          required
          placeholder="A brief summary of your post..."
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="body">Body Content *</label>
        <textarea
          id="body"
          name="body"
          rows="12"
          required
          placeholder="Write your full article here (supports Markdown)..."
        />
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="category">Category *</label>
          <select id="category" name="category" required>
            <option value="">Select a category</option>
            <option value="beginner-guides">Beginner Guides</option>
            <option value="gear-reviews">Gear Reviews</option>
            <option value="amp-reviews">Amp Reviews</option>
            <option value="effects-pedals">Effects Pedals</option>
            <option value="techniques">Techniques</option>
            <option value="interviews">Interviews</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="read_time">Read Time *</label>
          <input
            type="text"
            id="read_time"
            name="read_time"
            required
            placeholder="6 min read"
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="tags">Tags (comma-separated) *</label>
        <input
          type="text"
          id="tags"
          name="tags"
          required
          placeholder="beginner, electric-guitar, buying-guide"
        />
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="author">Author *</label>
          <input
            type="text"
            id="author"
            name="author"
            required
            placeholder="Voltage Central Team"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="author_email">Author Email *</label>
          <input
            type="email"
            id="author_email"
            name="author_email"
            required
            placeholder="editor@voltagecentral.com"
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="featured_image">Featured Image URL</label>
        <input
          type="text"
          id="featured_image"
          name="featured_image"
          placeholder="/images/post-hero.jpg"
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="meta_description">Meta Description</label>
        <textarea
          id="meta_description"
          name="meta_description"
          rows="2"
          placeholder="SEO description for search engines..."
        />
      </div>

      <div className={styles.checkboxGroup}>
        <label className={styles.checkboxLabel}>
          <input type="checkbox" name="is_featured" />
          <span>Featured Post</span>
        </label>

        <label className={styles.checkboxLabel}>
          <input type="checkbox" name="is_published" defaultChecked />
          <span>Publish Immediately</span>
        </label>
      </div>

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Creating..." : "Create Post"}
      </button>
    </form>
  );
}
