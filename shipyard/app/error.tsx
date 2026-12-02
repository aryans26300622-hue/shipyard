"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="status">
      <p>Something went wrong loading this page.</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
