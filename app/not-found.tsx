import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page-wrap error-page">
      <div className="eyebrow">404</div>
      <h1>Page not found</h1>
      <p>The page you are looking for is unavailable.</p>
      <Link href="/" className="button button-primary">
        Back to home
      </Link>
    </div>
  );
}
