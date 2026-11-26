// Small helpers so every page shows loading and error states the same way.
export function Loading() {
  return (
    <p className="status" role="status">
      Loading...
    </p>
  );
}

export function ErrorMessage({ message }) {
  return (
    <p className="status error" role="alert">
      {message}
    </p>
  );
}
