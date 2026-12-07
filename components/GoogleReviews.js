import { motion } from "framer-motion";
import Stars from "./Stars";

function GoogleG({ className = "w-5 h-5" }) {
    return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
    );
}

function Initial({ name }) {
    return (
        <div className="w-10 h-10 rounded-full bg-accent/15 text-accent flex items-center justify-center font-serif text-lg shrink-0">
            {name?.charAt(0) || "G"}
        </div>
    );
}

/**
 * Google reviews in a table (desktop) that becomes stacked cards on mobile.
 * data: { rating, total, url, reviews: [{ name, photo, rating, date, text }] }
 * limit: optional number of reviews to show
 */
export default function GoogleReviews({ data, limit }) {
    const reviews = limit ? data.reviews.slice(0, limit) : data.reviews;

    return (
        <div>
            {/* Summary badge */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-10">
                <div className="flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-full pl-4 pr-6 py-3">
                    <GoogleG className="w-7 h-7" />
                    <div className="text-left">
                        <div className="text-[11px] uppercase tracking-widest text-secondary font-semibold">Google Reviews</div>
                        {data.rating ? (
                            <div className="flex items-center gap-2">
                                <span className="font-serif text-xl text-primary">{data.rating.toFixed(1)}</span>
                                <Stars rating={data.rating} size="text-sm" />
                                {data.total && <span className="text-xs text-secondary">({data.total})</span>}
                            </div>
                        ) : (
                            <div className="text-sm text-primary">Read what our clients say</div>
                        )}
                    </div>
                </div>
            </div>

            {reviews.length > 0 ? (
                <div className="border border-gray-100 rounded-sm shadow-sm overflow-hidden bg-white">
                    {/* Table header (desktop only) */}
                    <div className="hidden md:grid grid-cols-[220px_130px_1fr] bg-primary text-white text-xs uppercase tracking-widest font-semibold">
                        <div className="px-6 py-4">Client</div>
                        <div className="px-6 py-4">Rating</div>
                        <div className="px-6 py-4">Review</div>
                    </div>
                    <ul className="divide-y divide-gray-100">
                        {reviews.map((r, i) => (
                            <motion.li
                                key={r.name + i}
                                className={`grid md:grid-cols-[220px_130px_1fr] gap-3 md:gap-0 p-6 md:p-0 ${i % 2 ? "md:bg-background" : ""}`}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: Math.min(i, 4) * 0.06, duration: 0.5 }}
                            >
                                <div className="flex items-center gap-3 md:px-6 md:py-5">
                                    {r.photo ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={r.photo} alt="" width={40} height={40} loading="lazy" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full shrink-0" />
                                    ) : (
                                        <Initial name={r.name} />
                                    )}
                                    <div>
                                        <div className="font-serif text-primary leading-tight">{r.name}</div>
                                        {r.date && <div className="text-xs text-gray-400 mt-0.5">{r.date}</div>}
                                    </div>
                                </div>
                                <div className="md:px-6 md:py-5 flex md:items-start">
                                    <Stars rating={r.rating} />
                                </div>
                                <p className="md:px-6 md:py-5 text-sm text-secondary font-light leading-relaxed">{r.text}</p>
                            </motion.li>
                        ))}
                    </ul>
                    {data.source === "google" && (
                        <div className="px-6 py-3 border-t border-gray-100 text-[11px] text-gray-400 flex items-center gap-2">
                            <GoogleG className="w-3.5 h-3.5" /> Reviews from Google
                        </div>
                    )}
                </div>
            ) : (
                <div className="text-center bg-white border border-gray-100 rounded-sm p-10 shadow-sm">
                    <p className="text-secondary font-light">Read our latest reviews directly on Google.</p>
                </div>
            )}

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <a
                    href={data.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 uppercase tracking-widest text-xs font-semibold transition-colors duration-300 rounded-sm"
                >
                    <GoogleG className="w-4 h-4" />
                    See All Reviews on Google
                </a>
            </div>
        </div>
    );
}
