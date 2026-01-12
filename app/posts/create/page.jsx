import React from "react";
import CreateForm from "./CreateForm";

export default function CreatePost() {
  return (
    <main>
      <h2 style={{ textAlign: "center", fontSize: "1.5rem" }}>
        Add a new ticket
      </h2>
      <CreateForm />
    </main>
  );
}
