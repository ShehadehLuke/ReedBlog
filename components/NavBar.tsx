'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    {
        label: "Home",
        href: "/",
    },
    {
        label: "Blog",
        href: "/blog",
    },
    {
        label: "Fiction",
        href: "/fiction",
    },
    {
        label: "Literary Non-Fiction",
        href: "/literary-nonfiction",
    },
    {
        label: "Technology",
        href: "/tech",
    }
]

export default function NavBar() {
    const pathname = usePathname();
    return (
        <nav className="flex flex-row items-center justify-center p-4 bg-zinc-50">
            <span className="text-gray-500 pr-8">|</span>
            {navItems.map((item) => (
                <div key={item.href} className="flex flex-row items-center justify-center">
                    <Link href={item.href} className={`${pathname === item.href ? "text-primary" : "text-gray-500"} hover:text-primary transition-colors hover:underline`}>
                        {item.label}
                    </Link>
                    <span className="text-gray-500 px-8">|</span>
                </div>
            ))}
        </nav>
    )
}