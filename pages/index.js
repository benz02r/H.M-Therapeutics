import Link from "next/link";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import GoogleReviews from "../components/GoogleReviews";
import { getGoogleReviews } from "../lib/reviews";
import CTASection from "../components/CTASection";
import { ADDRESS, MAPS_LINK, SITE_URL } from "../lib/site";
import Script from "next/script";

const services = [
    {
        id: "sports-injury",
        icon: "sports_kabaddi",
        title: "Sports Injury Relief",
        description: "Professional soft tissue therapy in Wolverhampton for athletes and active individuals.",
    },
    {
        id: "nervous-system",
        icon: "self_improvement",
        title: "Nervous System Reset",
        description: "Improves adaptability after stress, reduces the likelihood of burnout and improves sleep quality.",
    },
    {
        id: "recovery",
        icon: "fitness_center",
        title: "Tailored Recovery Programs",
        description: "Customised recovery plans designed to accelerate healing and prevent future injuries.",
    },
    {
        id: "pain-relief",
        icon: "healing",
        title: "Effective Pain Relief Therapy",
        description: "A targeted manual approach for chronic pain without the need for medication.",
    },
    {
        id: "lymphatic-drainage",
        icon: "water_drop",
        title: "Manual Lymphatic Drainage",
        description: "Gentle, specialist technique to ease water retention and swelling, support immunity and calm the nervous system.",
    },
    {
        id: "stretch-therapy",
        icon: "accessibility_new",
        title: "Stretch Therapy",
        description: "Improves flexibility and mobility for more confident movement, reduces imbalances and supports injury prevention and recovery.",
    },
];

export async function getStaticProps() {
    const reviews = await getGoogleReviews();
    return { props: { reviews }, revalidate: 86400 };
}

const steps = [
    { icon: "call", title: "Free Discovery Call", text: "A relaxed, no obligation chat with Hanisha about what is going on and what you want to get back to." },
    { icon: "assignment_ind", title: "Initial Consultation", text: "A one hour appointment to assess how you move, understand your history and begin targeted treatment." },
    { icon: "trending_up", title: "Your Tailored Plan", text: "A clear plan that fits your body, your goals and your lifestyle, so results last." },
];

export default function Home({ reviews }) {
    // This is the invisible code that tells Google exactly where you are for "Near Me" searches
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "HealthAndBeautyBusiness",
        "name": "HM Therapeutics",
        "image": `${SITE_URL}/images/og-image.jpg`,
        "logo": `${SITE_URL}/images/logo.png`,
        "description": "Soft tissue therapy, manual lymphatic drainage, nervous system reset and stretch therapy in Wolverhampton, West Midlands.",
        "@id": SITE_URL,
        "url": SITE_URL,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": ADDRESS.street,
            "addressLocality": ADDRESS.town,
            "addressRegion": ADDRESS.region,
            "postalCode": ADDRESS.postcode,
            "addressCountry": "GB"
        },
        "priceRange": "££",
        "hasMap": MAPS_LINK,
        "makesOffer": ["Soft Tissue Therapy", "Manual Lymphatic Drainage", "Nervous System Reset", "Stretch Therapy"].map((name) => ({
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": name, "areaServed": "Wolverhampton" }
        })),
        "areaServed": ["Wolverhampton", "West Midlands", "Walsall", "Dudley", "Bilston", "Sedgley"]
    };

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "HM Therapeutics",
        "url": SITE_URL
    };

    return (
        <>
            <SEO
                title="Soft Tissue Therapy & Lymphatic Drainage Wolverhampton | HM Therapeutics"
                description="Wolverhampton soft tissue therapy & manual lymphatic drainage. Expert clinical therapy in the West Midlands for chronic pain, swelling, stress and mobility. Book your free discovery call."
                keywords="soft tissue therapy wolverhampton, manual lymphatic drainage wolverhampton, lymphatic drainage massage west midlands, stretch therapy wolverhampton, nervous system reset, chronic pain therapy, massage near me, sports massage wolverhampton"
                path="/"
                schema={[structuredData, websiteSchema]}
            />

            {/* Mailchimp Connected Sites Script */}
            <Script
                id="mcjs"
                strategy="lazyOnload"
                dangerouslySetInnerHTML={{
                    __html: `
            !function(c,h,i,m,p){
              m=c.createElement(h),p=c.getElementsByTagName(h)[0],
              m.async=1,m.src=i,p.parentNode.insertBefore(m,p)
            }(document,"script",
            "https://chimpstatic.com/mcjs-connected/js/users/9d8e8ae2f4c2b7f6d37106745/59a407cac89cf3acf67e0635c.js");
          `,
                }}
            />

            <div className="min-h-screen bg-background text-secondary">
                <Navbar />

                <PageHero
                    size="lg"
                    image="/images/hero.jpg"
                    imageAlt="Hanisha providing soft tissue therapy at HM Therapeutics in Wolverhampton"
                    eyebrow="HM Therapeutics · Wolverhampton"
                    title="Wolverhampton Soft Tissue Therapy & Manual Lymphatic Drainage"
                    subtitle="Expert clinical therapy in the West Midlands to enable proactive recovery for demanding lifestyles."
                />

                {/* Trust Strip */}
                <section className="bg-primary text-white border-t border-white/10">
                    <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { value: "205+", label: "Happy Clients" },
                            { value: "BSc", label: "Science Backed Approach" },
                            { value: "Free", label: "Discovery Call" },
                            { value: "WV1", label: "Wolverhampton City Centre" },
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="text-2xl md:text-3xl font-serif text-accent">{item.value}</div>
                                <div className="mt-1 text-[11px] md:text-xs uppercase tracking-widest text-gray-400">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Services Section */}
                <section className="py-16 md:py-24 bg-background">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: -15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="text-accent uppercase tracking-[0.2em] text-xs font-semibold mb-3">What We Treat</div>
                        <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Our Premium Services</h2>
                        <div className="w-16 h-[1px] bg-accent mx-auto"></div>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto px-5 sm:px-6"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.15 },
                            },
                        }}
                    >
                        {services.map((service) => (
                            <motion.div
                                key={service.id}
                                className="p-6 md:p-8 bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-accent/40 transition-all duration-300 rounded-sm group flex flex-row md:flex-col items-start md:items-center gap-5 md:gap-0 text-left md:text-center"
                                variants={{
                                    hidden: { opacity: 0, y: 15 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                            >
                                <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 rounded-full bg-background flex items-center justify-center md:mb-6 group-hover:bg-accent/10 transition-colors duration-300">
                                    <span className="material-icons text-2xl md:text-4xl text-accent">
                                        {service.icon}
                                    </span>
                                </div>
                                <div>
                                <h3 className="text-lg md:text-xl font-serif text-primary mb-2 md:mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-secondary text-sm font-light leading-relaxed">
                                    {service.description}
                                </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <div className="text-center mt-14">
                        <Link
                            href="/services"
                            className="inline-block border border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold transition-colors duration-300 rounded-sm"
                        >
                            Explore Our Services
                        </Link>
                    </div>
                </section>

                {/* Meet Hanisha */}
                <section className="py-16 md:py-24 bg-white overflow-hidden">
                    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 md:gap-20 items-center">
                        <motion.div
                            className="relative"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="relative aspect-[4/5] sm:aspect-[4/3] md:aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
                                <Image
                                    src="/images/about.jpg"
                                    alt="Hanisha, soft tissue therapist and founder of HM Therapeutics"
                                    fill
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    quality={70}
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 right-4 md:-right-6 bg-primary text-white px-7 py-5 shadow-xl border-t-2 border-accent">
                                <div className="text-3xl font-serif text-accent">205+</div>
                                <div className="text-[11px] uppercase tracking-widest text-gray-300">Happy Clients</div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="text-accent uppercase tracking-[0.2em] text-xs font-semibold mb-3">Meet Your Therapist</div>
                            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">Meet Hanisha</h2>
                            <div className="space-y-4 text-secondary font-light leading-relaxed">
                                <p>
                                    With a BSc in Biochemistry and a clinical, evidence based approach, Hanisha has helped everyone from high
                                    performing athletes to people living with chronic pain, stress and poor lymphatic health.
                                </p>
                                <p>
                                    We believe people aged 34+ shouldn&apos;t feel like they&apos;re 60 in the prime years of their life.
                                </p>
                            </div>
                            <blockquote className="mt-8 pl-5 border-l-2 border-accent font-serif italic text-lg text-primary">
                                &ldquo;Let&apos;s get you back to doing what you love, in the way you love to do it.&rdquo;
                            </blockquote>
                            <Link
                                href="/about"
                                className="mt-10 inline-flex items-center gap-2 text-primary uppercase tracking-widest text-xs font-semibold border-b border-accent pb-1 hover:text-accent transition-colors"
                            >
                                Read Hanisha&apos;s Story
                                <span className="material-icons text-base">arrow_forward</span>
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="py-16 md:py-24 bg-primary text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(197,160,89,0.12),_transparent_60%)]" />
                    <div className="relative max-w-6xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <div className="text-accent uppercase tracking-[0.2em] text-xs font-semibold mb-3">How It Works</div>
                            <h2 className="text-3xl md:text-4xl font-serif mb-4">Three Simple Steps</h2>
                            <div className="w-16 h-[1px] bg-accent mx-auto"></div>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
                            {steps.map((step, i) => (
                                <motion.div
                                    key={step.title}
                                    className="relative p-8 border border-white/10 bg-white/[0.03] rounded-sm hover:border-accent/50 transition-colors duration-300"
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.12, duration: 0.6 }}
                                >
                                    <div className="absolute top-6 right-7 font-serif text-5xl text-white/5">0{i + 1}</div>
                                    <span className="material-icons text-3xl text-accent mb-5">{step.icon}</span>
                                    <h3 className="text-xl font-serif mb-3">{step.title}</h3>
                                    <p className="text-gray-400 font-light text-sm leading-relaxed">{step.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Google Reviews (only shown once reviews are available) */}
                {reviews.reviews.length > 0 && (
                    <section className="py-16 md:py-24 bg-background">
                        <div className="max-w-5xl mx-auto px-6">
                            <div className="text-center mb-12">
                                <div className="text-accent uppercase tracking-[0.2em] text-xs font-semibold mb-3">Testimonials</div>
                                <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">What Our Clients Say</h2>
                                <div className="w-16 h-[1px] bg-accent mx-auto"></div>
                            </div>
                            <GoogleReviews data={reviews} limit={3} />
                        </div>
                    </section>
                )}

                <CTASection />

                {/* Footer */}
                <Footer />
            </div>
        </>
    );
}