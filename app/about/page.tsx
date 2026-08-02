import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: "About Maine Dispatch, a statewide news publication reporting from across Maine.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "About" }]} />
        <h1 className="font-serif text-3xl sm:text-4xl text-ink mt-4">About Maine Dispatch</h1>
        <div className="article-body text-ink text-[17px] mt-8">
          <p>
            Maine Dispatch is a statewide news publication reporting from
            Portland and the working coast to interior forests, mountain
            communities, river towns and Aroostook County. Our newsroom
            covers the state as a whole, not a single region or coastline.
          </p>
          <p>
            We report on politics, business, fisheries, forestry,
            manufacturing, housing, education, healthcare, transportation,
            environment, food and culture, travel, wellness, sports and the
            long-form issues shaping Maine communities.
          </p>
          <h2>Our Approach</h2>
          <p>
            Maine Dispatch is built for readers across Southern Maine,
            Greater Portland, the Kennebec Valley, the Midcoast, DownEast,
            Acadia, the Maine Highlands, the Lakes and Mountains region and
            Aroostook County. We aim for clarity, credibility and steady,
            independent reporting rather than sensationalism.
          </p>
          <h2>Independence</h2>
          <p>
            Maine Dispatch is editorially independent. Our reporting is
            guided by our{" "}
            <a href="/editorial-standards">editorial standards</a> and
            corrected openly when we get something wrong, as documented on
            our <a href="/corrections">corrections page</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
