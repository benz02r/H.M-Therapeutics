import Image from "next/image";
import { motion } from "framer-motion";
import CTAButtons from "./CTAButtons";

/**
 * Shared hero used at the top of every page.
 * - image: optional background photo (served responsively via next/image)
 * - size: "lg" for the home page, "md" for everything else
 */
export default function PageHero({ eyebrow, title, subtitle, image, imageAlt = "", size = "md", meta, showCTAs = true }) {
    const height = size === "lg" ? "min-h-[100svh] md:min-h-[92vh]" : "min-h-[70svh] md:min-h-[62vh]";
    const titleSize =
        size === "lg"
            ? "text-[2.35rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl"
            : "text-[2.25rem] leading-[1.15] sm:text-5xl md:text-6xl";

    return (
        <section className={`relative ${height} flex items-center justify-center text-center text-white overflow-hidden bg-primary`}>
            {image ? (
                <>
                    <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        priority
                        sizes="100vw"
                        quality={70}
                        className="object-cover object-center animate-slow-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/65 to-primary/95" />
                </>
            ) : (
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,160,89,0.18),_transparent_60%)]" />
            )}
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

            <motion.div
                className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-6 pt-28 pb-16 md:pt-32 md:pb-20"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
                {eyebrow && (
                    <div className="inline-flex items-center gap-3 mb-5 text-accent uppercase tracking-[0.25em] text-[11px] sm:text-xs font-semibold">
                        <span className="hidden sm:block h-px w-6 bg-accent/60" />
                        {eyebrow}
                        <span className="hidden sm:block h-px w-6 bg-accent/60" />
                    </div>
                )}
                <h1 className={`font-serif font-medium text-white ${titleSize}`}>{title}</h1>
                {subtitle && (
                    <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
                        {subtitle}
                    </p>
                )}
                {meta && <div className="mt-5 text-xs sm:text-sm text-gray-400 uppercase tracking-widest">{meta}</div>}
                {showCTAs && <CTAButtons className="mt-10" />}
            </motion.div>
        </section>
    );
}
