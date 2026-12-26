import Link from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; ready: boolean; className?: string; onClick?: () => void; children: ReactNode };

export default function NavLink({ href, ready, className = "", onClick, children }: Props) {
    if (!ready) {
        return (
            <span aria-disabled="true" title="Coming soon" className={`cursor-default ${className}`}>{children}</span>
        );
    }

    return (
        <Link href={href} className={className} onClick={onClick}>
            {children}
        </Link>
    );
}