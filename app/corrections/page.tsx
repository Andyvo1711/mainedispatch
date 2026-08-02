import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Corrections",
  description: "How Maine Dispatch handles corrections to published reporting.",
  path: "/corrections",
});

export default function CorrectionsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "Corrections" }]} />
        <h1 className="font-serif text-3xl sm:text-4xl text-ink mt-4">Corrections</h1>
        <div className="article-body text-ink text-[17px] mt-8">
          <p>
            Maine Dispatch corrects errors in its published reporting as
            quickly as possible. When a factual error is identified, we
            update the article and note the correction.
          </p>
          <h2>Reporting an Error</h2>
          <p>
            If you believe a Maine Dispatch article contains an error,
            contact us at corrections@mainedispatch.example with the
            article title, the URL, and a description of the issue.
          </p>
          <h2>Our Process</h2>
          <p>
            Corrections are reviewed by the editorial staff and applied
            directly to the article. Significant corrections are noted
            within the story.
          </p>
        </div>
      </div>
    </div>
  );
}
