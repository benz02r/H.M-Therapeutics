import Link from "next/link";
import { CTA_LINKS } from "../lib/site";

/**
 * The three booking buttons shown at the top and bottom of every page.
 * variant: "dark" (on dark/hero backgrounds) or "accent" (on the gold CTA band)
 */
export default function CTAButtons({ variant = "dark", className = "" }) {
    const base =
        "w-full sm:w-auto inline-block text-center px-6 py-4 uppercase tracking-widest text-xs md:text-sm font-semibold rounded-sm shadow-sm transition-colors duration-300";

    const styles =
        variant === "accent"
            ? {
                  primary: "bg-primary text-white hover:bg-gray-900",
                  secondary: "bg-white text-primary hover:bg-gray-100",
                  tertiary: "border border-white text-white hover:bg-white hover:text-primary",
              }
            : {
                  primary: "bg-accent text-white hover:bg-accentHover",
                  secondary: "bg-white text-primary hover:bg-gray-100",
                  tertiary: "border border-white/70 text-white hover:border-accent hover:text-accent",
              };

    return (
        <div className={`flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto ${className}`}>
            <Link href={CTA_LINKS.consultation} className={`${base} ${styles.primary}`}>
                Book Your Consultation
            </Link>
            <Link href={CTA_LINKS.discovery} className={`${base} ${styles.secondary}`}>
                Book Your Free Discovery Call
            </Link>
            <Link href={CTA_LINKS.contact} className={`${base} ${styles.tertiary}`}>
                Contact Us Today, Let&apos;s Reduce Your Pain
            </Link>
        </div>
    );
}
