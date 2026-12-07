import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTAButtons from "../components/CTAButtons";
import CTASection from "../components/CTASection";
import { motion } from "framer-motion";
import { MAPS_LINK } from "../lib/site";

/**
 * VIDEO TESTIMONIALS (primary)
 * Add each video Hanisha sends here. Two options:
 *  - Self hosted: put the file in /public/videos and set  src: "/videos/sarah.mp4"
 *  - YouTube:     set youtubeId: "dQw4w9WgXcQ"  (the ID from the YouTube URL)
 * poster is an optional thumbnail image, e.g. "/images/testimonials/sarah.jpg"
 */
const videoTestimonials = [
    // { name: "Client name", treatment: "Soft Tissue Therapy", src: "/videos/client-1.mp4", poster: "" },
    // { name: "Client name", treatment: "Manual Lymphatic Drainage", youtubeId: "VIDEO_ID" },
];

/**
 * GOOGLE REVIEWS (secondary, shown in a table underneath the videos)
 * Copy reviews from the HM Therapeutics Google Business Profile here.
 */
const googleReviews = [
    // { name: "Client name", rating: 5, date: "November 2026", review: "Review text copied from Google" },
];

const PLACEHOLDER_COUNT = 3;

function Stars({ rating }) {
    return (
        <span className="inline-flex text-accent" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="material-icons text-base">
                    {i < rating ? "star" : "star_border"}
                </span>
            ))}
        </span>
    );
}

function VideoCard({ video }) {
    return (
        <div className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative aspect-[9/16] sm:aspect-video bg-primary">
                {video.youtubeId ? (
                    <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                        title={`${video.name} testimonial`}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                ) : (
                    <video className="absolute inset-0 w-full h-full object-cover" src={video.src} poster={video.poster || undefined} controls preload="metadata" playsInline />
                )}
            </div>
            <div className="p-6 text-center">
                <h3 className="font-serif text-lg text-primary">{video.name}</h3>
                {video.treatment && <p className="text-xs uppercase tracking-widest text-accent mt-1">{video.treatment}</p>}
            </div>
        </div>
    );
}

function VideoPlaceholder() {
    return (
        <div className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden">
            <div className="relative aspect-video bg-primary flex flex-col items-center justify-center text-white">
                <span className="material-icons text-6xl text-accent mb-3">play_circle</span>
                <span className="text-xs uppercase tracking-widest text-gray-300">Client story coming soon</span>
            </div>
            <div className="p-6 text-center">
                <h3 className="font-serif text-lg text-primary">Video Testimonial</h3>
            </div>
        </div>
    );
}

export default function Testimonials() {
    const reviewSchema =
        googleReviews.length > 0
            ? {
                  "@context": "https://schema.org",
                  "@type": "HealthAndBeautyBusiness",
                  name: "HM Therapeutics",
                  url: "https://www.hmtherapeutics.co.uk",
                  review: googleReviews.map((r) => ({
                      "@type": "Review",
                      author: { "@type": "Person", name: r.name },
                      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
                      reviewBody: r.review,
                  })),
              }
            : null;

    return (
        <>
            <Head>
                <title>Client Testimonials & Reviews | HM Therapeutics Wolverhampton</title>
                <meta
                    name="description"
                    content="Hear from real clients of HM Therapeutics in Wolverhampton. Video testimonials and Google reviews for soft tissue therapy, manual lymphatic drainage and stretch therapy."
                />
                <meta name="keywords" content="HM Therapeutics reviews, massage wolverhampton reviews, soft tissue therapy reviews, lymphatic drainage reviews west midlands" />
                <meta property="og:title" content="Client Testimonials | HM Therapeutics Wolverhampton" />
                <meta property="og:url" content="https://www.hmtherapeutics.co.uk/testimonials" />
                <meta property="og:image" content="https://www.hmtherapeutics.co.uk/images/hero.jpg" />
                <link rel="canonical" href="https://www.hmtherapeutics.co.uk/testimonials" />
                {reviewSchema && (
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
                )}
            </Head>

            <div className="min-h-screen bg-background text-secondary font-sans">
                <Navbar />

                {/* Hero Section */}
                <section className="relative min-h-[50vh] py-24 bg-[url('/images/about.jpg')] bg-cover bg-center flex items-center justify-center text-white text-center">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary/95"></div>
                    <motion.div
                        className="relative z-10 max-w-4xl mx-auto px-6 mt-16 md:mt-10"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <motion.div
                            className="inline-block mb-4 text-accent uppercase tracking-[0.2em] text-sm font-semibold"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.3 }}
                        >
                            205+ Happy Clients
                        </motion.div>
                        <h1 className="text-4xl md:text-6xl font-serif font-medium mb-6">Testimonials</h1>
                        <p className="text-lg md:text-xl font-light tracking-wide text-gray-300 max-w-2xl mx-auto">
                            Real people, real results. Hear it from our clients in their own words.
                        </p>
                        <CTAButtons className="mt-10" />
                    </motion.div>
                </section>

                {/* Video Testimonials */}
                <section className="py-24 bg-background">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: -15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Client Stories</h2>
                            <div className="w-16 h-[1px] bg-accent mx-auto mb-6"></div>
                            <p className="text-lg text-secondary font-light">Watch our clients share their experience</p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {videoTestimonials.length > 0
                                ? videoTestimonials.map((video, index) => (
                                      <motion.div
                                          key={video.name + index}
                                          initial={{ opacity: 0, y: 15 }}
                                          whileInView={{ opacity: 1, y: 0 }}
                                          viewport={{ once: true }}
                                          transition={{ delay: index * 0.1, duration: 0.6 }}
                                      >
                                          <VideoCard video={video} />
                                      </motion.div>
                                  ))
                                : Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => <VideoPlaceholder key={index} />)}
                        </div>
                    </div>
                </section>

                {/* Google Reviews */}
                <section className="py-24 bg-white">
                    <div className="max-w-5xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-12"
                            initial={{ opacity: 0, y: -15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Google Reviews</h2>
                            <div className="w-16 h-[1px] bg-accent mx-auto mb-6"></div>
                            <p className="text-lg text-secondary font-light">What our clients say about us on Google</p>
                        </motion.div>

                        <div className="overflow-x-auto border border-gray-100 rounded-sm shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-primary text-white">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold uppercase tracking-widest text-xs">Client</th>
                                        <th className="px-6 py-4 font-semibold uppercase tracking-widest text-xs">Rating</th>
                                        <th className="px-6 py-4 font-semibold uppercase tracking-widest text-xs">Review</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {googleReviews.length > 0 ? (
                                        googleReviews.map((r, index) => (
                                            <tr key={r.name + index} className={index % 2 === 0 ? "bg-white" : "bg-background"}>
                                                <td className="px-6 py-5 align-top whitespace-nowrap">
                                                    <div className="font-serif text-primary">{r.name}</div>
                                                    {r.date && <div className="text-xs text-gray-400 mt-1">{r.date}</div>}
                                                </td>
                                                <td className="px-6 py-5 align-top whitespace-nowrap"><Stars rating={r.rating} /></td>
                                                <td className="px-6 py-5 align-top font-light leading-relaxed">{r.review}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr className="bg-background">
                                            <td colSpan={3} className="px-6 py-10 text-center font-light">
                                                Read our latest reviews directly on Google using the button below.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-10 text-center">
                            <a
                                href={MAPS_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 uppercase tracking-widest text-sm font-semibold transition-colors duration-300 rounded-sm"
                            >
                                <span className="material-icons text-base">star</span>
                                See All Reviews on Google
                            </a>
                        </div>
                    </div>
                </section>

                <CTASection title="Ready to Write Your Own Success Story?" />

                <Footer />
            </div>
        </>
    );
}
