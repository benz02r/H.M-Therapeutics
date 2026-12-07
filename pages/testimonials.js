import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTASection from "../components/CTASection";
import { motion } from "framer-motion";
import GoogleReviews from "../components/GoogleReviews";
import { getGoogleReviews } from "../lib/reviews";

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

const PLACEHOLDER_COUNT = 3;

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

export async function getStaticProps() {
    const reviews = await getGoogleReviews();
    // Re-check Google once a day
    return { props: { reviews }, revalidate: 86400 };
}

export default function Testimonials({ reviews }) {
    return (
        <>
            <SEO
                title="Client Testimonials & Reviews | HM Therapeutics Wolverhampton"
                description="Hear from real clients of HM Therapeutics in Wolverhampton. Video testimonials and Google reviews for soft tissue therapy, manual lymphatic drainage and stretch therapy."
                keywords="HM Therapeutics reviews, massage wolverhampton reviews, soft tissue therapy reviews, lymphatic drainage reviews west midlands"
                path="/testimonials"
            />

            <div className="min-h-screen bg-background text-secondary font-sans">
                <Navbar />

                <PageHero
                    image="/images/about.jpg"
                    imageAlt="HM Therapeutics clinic"
                    eyebrow="205+ Happy Clients"
                    title="Testimonials"
                    subtitle="Real people, real results. Hear it from our clients in their own words."
                />

                {/* Video Testimonials */}
                <section className="py-16 md:py-24 bg-background">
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
                <section className="py-16 md:py-24 bg-white">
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

                        <GoogleReviews data={reviews} />
                    </div>
                </section>

                <CTASection title="Ready to Write Your Own Success Story?" />

                <Footer />
            </div>
        </>
    );
}
