"use client";

import { Facebook, Twitter, Mail, Link2 } from "lucide-react";
import { useState } from "react";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export default function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[11px] uppercase tracking-widest text-muted mr-1">
        Share
      </span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook"
        className="text-muted hover:text-signal-red transition-colors"
      >
        <Facebook size={17} strokeWidth={1.5} />
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Twitter"
        className="text-muted hover:text-signal-red transition-colors"
      >
        <Twitter size={17} strokeWidth={1.5} />
      </a>
      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        aria-label="Share by email"
        className="text-muted hover:text-signal-red transition-colors"
      >
        <Mail size={17} strokeWidth={1.5} />
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy link"
        className="text-muted hover:text-signal-red transition-colors"
      >
        <Link2 size={17} strokeWidth={1.5} />
      </button>
      {copied && <span className="text-xs text-pine">Copied</span>}
    </div>
  );
}
