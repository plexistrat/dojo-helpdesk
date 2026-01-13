import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ textAlign: "center" }}>
      <h2 style={{ color: "red", fontSize: "1.5rem" }}>We Hit a Brick Wall.</h2>
      <p>We could not find the post you were looking for.</p>
      <p>
        Go back to all{" "}
        <Link
          style={{
            textDecorationLine: "none",
            color: "blue",
            fontSize: "1.25rem",
          }}
          href="/"
        >
          Homepage
        </Link>
        .
      </p>
    </main>
  );
}
