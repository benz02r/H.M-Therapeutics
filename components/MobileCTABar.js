import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { CTA_LINKS } from "../lib/site";

/** Sticky booking bar on phones and tablets. Appears after scrolling past the hero. */
export default function MobileCTABar() {
    const { pathname } = useRouter();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [pathname]);

    if (pathname === "/contact") return null;

    return (
        <div
            className={`lg:hidden fixed bottom-0 inset-x-0 z-40 bg-primary/95 backdrop-blur-md border-t border-white/10 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-3 transition-transform duration-300 ${
                visible ? "translate-y-0" : "translate-y-full"
            }`}
        >
            <Link
                href={CTA_LINKS.discovery}
                className="flex items-center justify-center gap-1.5 bg-white text-primary py-3 rounded-sm text-[11px] uppercase tracking-widest font-semibold"
            >
                <span className="material-icons text-base">call</span>
                Free Call
            </Link>
            <Link
                href={CTA_LINKS.consultation}
                className="flex items-center justify-center gap-1.5 bg-accent text-white py-3 rounded-sm text-[11px] uppercase tracking-widest font-semibold"
            >
                <span className="material-icons text-base">event_available</span>
                Book Now
            </Link>
        </div>
    );
}
