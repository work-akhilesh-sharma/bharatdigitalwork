import type { ReactNode } from "react";

export const wrap = "mx-auto w-full max-w-[1800px] px-5 sm:px-10 lg:px-[6vw]";
export const card = "rounded-xl border border-line bg-paper p-6";

export function Section({ id, title, tint, children }: { id?: string; title: string; tint?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`border-t border-line py-14 ${tint ? "bg-sand" : ""}`}>
      <div className={wrap}>
        <h2 className="mb-8 font-serif text-3xl sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Button({ href, children, className}: { href: string; children: ReactNode, className?: string }) {
  return <a href={href} className={`inline-block whitespace-nowrap rounded-full bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-leaf ${className}`}>{children}</a>;
}

export function Bullets({ items }: { items: string[] }) {
  return <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-ink/75">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}
