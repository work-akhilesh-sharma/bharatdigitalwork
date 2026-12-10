"use client"

import { useEffect, useState } from "react";

export default function FooterYear() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    if (year === null) return null;

    return <span>© {year} Bharat Digital Work. All rights reserved.</span>;
}