import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { NAV_LINKS } from "../lib/site";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolling, setScrolling] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => setScrolling(window.scrollY > 20);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close the mobile menu whenever the route changes
    useEffect(() => {
        const close = () => setMenuOpen(false);
        router.events.on("routeChangeStart", close);
        return () => router.events.off("routeChangeStart", close);
    }, [router.events]);

    // Stop the page scrolling behind the open mobile menu
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const isActive = (path) => (path === "/" ? router.pathname === "/" : router.pathname.startsWith(path));
    const solid = scrolling || menuOpen;

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                solid ? "bg-primary/95 backdrop-blur-md shadow-lg py-2" : "bg-transparent py-4"
            }`}
        >
            <div className="flex items-center justify-between px-6 max-w-7xl mx-auto">
                <Link href="/" aria-label="HM Therapeutics home" className="shrink-0">
                    <Image
                        src="/images/logo-transparent.png"
                        alt="HM Therapeutics"
                        width={800}
                        height={583}
                        priority
                        className={`w-auto transition-all duration-300 ${solid ? "h-14" : "h-20"}`}
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8 text-white text-sm font-medium tracking-wide" aria-label="Main">
                    {NAV_LINKS.map((item) => (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`relative py-1 transition-colors duration-200 hover:text-accent after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-accent after:transition-all after:duration-300 ${
                                isActive(item.path) ? "text-accent after:w-full" : "after:w-0 hover:after:w-full"
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="px-6 py-2.5 rounded-sm border border-accent bg-accent text-white uppercase tracking-widest text-xs font-semibold hover:bg-transparent hover:text-accent transition-all duration-300"
                    >
                        Contact Us
                    </Link>
                </nav>

                <button
                    className="lg:hidden text-white p-2 -mr-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    <span className="material-icons text-3xl">{menuOpen ? "close" : "menu"}</span>
                </button>
            </div>

            {/* Mobile Navigation */}
            <div
                className={`lg:hidden absolute top-full left-0 w-full h-screen overflow-y-auto bg-primary border-t border-white/10 transition-all duration-300 ${
                    menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
                }`}
            >
                <nav className="flex flex-col px-6 py-6 text-white" aria-label="Mobile">
                    {NAV_LINKS.map((item) => (
                        <Link
                            key={item.name}
                            href={item.path}
                            onClick={() => setMenuOpen(false)}
                            className={`py-3 border-b border-white/5 text-center tracking-wide transition-colors ${
                                isActive(item.path) ? "text-accent" : "hover:text-accent"
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        onClick={() => setMenuOpen(false)}
                        className="mt-6 w-full text-center px-5 py-4 rounded-sm bg-accent text-white uppercase tracking-widest text-xs font-semibold"
                    >
                        Contact Us
                    </Link>
                </nav>
            </div>
        </header>
    );
}
