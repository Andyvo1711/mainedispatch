import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: "Contact the Maine Dispatch newsroom.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "Contact" }]} />
        <h1 className="font-serif text-3xl sm:text-4xl text-ink mt-4">Contact the Newsroom</h1>
        <div className="article-body text-ink text-[17px] mt-8">
          <p>
            Have a story tip, correction request or general inquiry? We want
            to hear from readers across every region of Maine.
          </p>
          <h2>Newsroom</h2>
          <p>newsroom@mainedispatch.example</p>
          <h2>Story Tips</h2>
          <p>tips@mainedispatch.example</p>
          <h2>Corrections</h2>
          <p>
            To report an error, please see our{" "}
            <a href="/corrections">corrections process</a>.
          </p>
          <h2>Mailing Address</h2>
          <p>
            Maine Dispatch
            <br />
            120 Commercial Street
            <br />
            Portland, ME 04101
          </p>
        </div>
      </div>
    </div>
  );
}
