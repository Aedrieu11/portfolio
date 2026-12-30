import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24">
      <h1 className="font-display text-3xl font-bold">Page not found</h1>
      <Link href="/" className="btn mt-6">Back to home</Link>
    </div>
  );
}
