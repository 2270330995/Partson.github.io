import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-start gap-4 px-4 py-24 sm:px-6">
      <p className="text-sm font-medium text-accent">404</p>
      <h1 className="text-3xl font-semibold text-fg">This page is missing</h1>
      <p className="text-fg-muted leading-relaxed">
        The link might be old, or the page was moved. Let’s get you back somewhere
        useful.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Go home
      </Link>
    </div>
  );
}
