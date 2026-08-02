import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial Standards",
  description: "The editorial standards that guide Maine Dispatch reporting.",
  path: "/editorial-standards",
});

export default function EditorialStandardsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "Editorial Standards" }]} />
        <h1 className="font-serif text-3xl sm:text-4xl text-ink mt-4">Editorial Standards</h1>
        <div className="article-body text-ink text-[17px] mt-8">
          <p>
            Maine Dispatch follows a set of editorial standards that apply
            to every report we publish, from statewide policy coverage to
            local community reporting.
          </p>
          <h2>Accuracy</h2>
          <p>
            We verify facts before publication and update stories when new
            information becomes available. Unsupported claims are not
            published as fact.
          </p>
          <h2>Fairness</h2>
          <p>
            Reporting on public institutions, businesses and individuals
            includes relevant context and, where appropriate, an
            opportunity to respond.
          </p>
          <h2>Independence</h2>
          <p>
            Maine Dispatch does not accept payment in exchange for coverage.
            Advertising, where present, is clearly distinguished from
            editorial content.
          </p>
          <h2>Corrections</h2>
          <p>
            Errors are corrected promptly and transparently. See our{" "}
            <a href="/corrections">corrections page</a> for details.
          </p>
        </div>
      </div>
    </div>
  );
}
