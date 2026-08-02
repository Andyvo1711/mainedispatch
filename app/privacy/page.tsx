import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "The Maine Dispatch privacy policy.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "Privacy" }]} />
        <h1 className="font-serif text-3xl sm:text-4xl text-ink mt-4">Privacy Policy</h1>
        <div className="article-body text-ink text-[17px] mt-8">
          <p>
            This privacy policy describes how Maine Dispatch handles
            information from visitors to this website.
          </p>
          <h2>Information We Collect</h2>
          <p>
            If you subscribe to our newsletter, we collect the email
            address you provide. We do not sell reader information to
            third parties.
          </p>
          <h2>Cookies</h2>
          <p>
            This site may use minimal cookies necessary for basic
            functionality. It does not use third-party advertising trackers.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about this policy can be directed to
            privacy@mainedispatch.example.
          </p>
        </div>
      </div>
    </div>
  );
}
