import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

interface DispatchBreadcrumbProps {
  items: Crumb[];
  light?: boolean;
}

export default function DispatchBreadcrumb({ items, light = false }: DispatchBreadcrumbProps) {
  const all: Crumb[] = [{ label: "Dispatch", href: "/" }, ...items];
  const baseColor = light ? "text-fog/70" : "text-muted";
  const currentColor = light ? "text-white" : "text-ink";

  return (
    <nav aria-label="Breadcrumb" className={`font-mono text-[11px] uppercase tracking-widest ${baseColor}`}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {all.map((item, index) => (
          <li key={index} className="flex items-center gap-x-2">
            {index > 0 && <span className="text-granite">•</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-signal-red transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={currentColor}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
