import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="font-serif text-5xl">Page not found</h1>
      <p className="mt-4 text-lg text-muted">That page does not exist or has moved.</p>
      <Link
        href="/services"
        className="mt-8 inline-block rounded-sm bg-teal-deep px-6 py-3 text-white"
      >
        Browse services
      </Link>
    </section>
  );
}
