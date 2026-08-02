import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description: "The Maine Dispatch terms of use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "Terms" }]} />
        <h1 className="font-serif text-3xl sm:text-4xl text-ink mt-4">Terms of Use</h1>
        <div className="article-body text-ink text-[17px] mt-8">
          <p>
            By accessing Maine Dispatch, you agree to the following terms.
          </p>
          <h2>Content Use</h2>
          <p>
            Articles published on Maine Dispatch are the property of Maine
            Dispatch. Excerpts may be shared with attribution and a link
            back to the original article.
          </p>
          <h2>Accuracy</h2>
          <p>
            While we strive for accuracy, Maine Dispatch makes no
            warranties regarding the completeness or reliability of
            published content.
          </p>
          <h2>Changes</h2>
          <p>
            These terms may be updated periodically. Continued use of the
            site constitutes acceptance of the current terms.
          </p>
        </div>
      </div>
    </div>
  );
}
