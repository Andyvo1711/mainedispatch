import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-paper min-h-[60vh] flex items-center">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-signal-red">
          Dispatch Not Found
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink mt-4">
          This report doesn&apos;t exist.
        </h1>
        <p className="text-muted mt-4 leading-relaxed">
          The page you&apos;re looking for may have been moved, renamed, or
          never filed. Try returning to the front page or searching the
          full archive.
        </p>
        <div className="flex items-center justify-center gap-4 mt-8">
          <Link
            href="/"
            className="bg-signal-red text-white font-medium text-sm px-6 py-3 hover:bg-signal-red/90 transition-colors"
          >
            Return Home
          </Link>
          <Link
            href="/search"
            className="border border-line text-ink font-medium text-sm px-6 py-3 hover:border-signal-red hover:text-signal-red transition-colors"
          >
            Search Dispatch
          </Link>
        </div>
      </div>
    </div>
  );
}
