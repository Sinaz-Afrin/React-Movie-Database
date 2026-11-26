import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="notice">
      <h1>Page not found</h1>
      <p>That address doesn't match any page.</p>
      <Link to="/" className="btn">
        Back to browse
      </Link>
    </section>
  );
}
