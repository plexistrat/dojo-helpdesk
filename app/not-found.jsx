import Link from "next/link";
import React from "react";

export default function Notfound() {
  return (
    <main style={{ textAlign: "center" }}>
      <h2 style={{ fontSize: "1.5rem" }}>There was a problem.</h2>
      <p style={{ fontSize: "1.25rem" }}>
        We could not find the page you are looking for
      </p>
      <p>
        Go back to the{" "}
        <Link
          style={{
            textDecorationLine: "none",
            color: "blue",
            fontSize: "1.25rem",
          }}
          href="/posts"
        >
          Posts
        </Link>
      </p>
      <p>
        {" "}
        or the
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
      </p>
    </main>
  );
}
