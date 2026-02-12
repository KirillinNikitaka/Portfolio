import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="container not-found">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link className="button" to="/">
        Go home
      </Link>
    </main>
  );
}
