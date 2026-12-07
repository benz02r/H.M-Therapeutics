import Link from "next/link";
import { motion } from "framer-motion";
import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTAButtons from "../components/CTAButtons";
import CTASection from "../components/CTASection";
import { ADDRESS, SITE_URL } from "../lib/site";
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

export default function Home() {
    // This is the invisible code that tells Google exactly where you are for "Near Me" searches
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "HealthAndBeautyBusiness",
        "name": "HM Therapeutics",
        "image": `${SITE_URL}/images/logo.png`,
        "description": "Soft tissue therapy, manual lymphatic drainage, nervous system reset and stretch therapy in Wolverhampton, West Midlands.",
        "@id": SITE_URL,
        "url": SITE_URL,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": `${ADDRESS.building}, ${ADDRESS.street}`,
            "addressLocality": ADDRESS.town,
            "addressRegion": ADDRESS.region,
            "postalCode": ADDRESS.postcode,
            "addressCountry": "GB"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "52.5737",
            "longitude": "-2.1304"
        },
        "priceRange": "££",
        "areaServed": ["Wolverhampton", "West Midlands", "Walsall", "Dudley", "Bilston", "Sedgley"]
    };

    return (
        <>
            <Head>
                {/* Optimised Title & Meta for your requested keywords */}
                <title>Soft Tissue Therapy & Lymphatic Drainage Wolverhampton | HM Therapeutics</title>
                <meta name="description" content="Wolverhampton soft tissue therapy & manual lymphatic drainage. Expert clinical therapy in the West Midlands for chronic pain, swelling, stress and mobility. Book your free discovery call." />
                <meta name="keywords" content="soft tissue therapy wolverhampton, manual lymphatic drainage wolverhampton, lymphatic drainage massage west midlands, stretch therapy wolverhampton, nervous system reset, chronic pain therapy, massage near me, sports massage wolverhampton" />

                {/* Open Graph / Social Media Tags */}
                <meta property="og:title" content="Soft Tissue Therapy & Lymphatic Drainage Wolverhampton | HM Therapeutics" />
                <meta property="og:description" content="Expert clinical therapy in the West Midlands to enable proactive recovery for demanding lifestyles." />
                <link rel="canonical" href="https://www.hmtherapeutics.co.uk/" />
                <meta property="og:url" content="https://www.hmtherapeutics.co.uk" />
                <meta property="og:type" content="website" />
                <meta property="og:image" content="https://www.hmtherapeutics.co.uk/images/hero.jpg" />
                <meta property="og:site_name" content="HM Therapeutics" />
                <meta property="og:locale" content="en_GB" />

                {/* Twitter Cards */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Soft Tissue Therapy & Lymphatic Drainage Wolverhampton | HM Therapeutics" />
                <meta name="twitter:description" content="Soft tissue therapy, manual lymphatic drainage, nervous system reset and stretch therapy in Wolverhampton." />
                <meta name="twitter:image" content="https://www.hmtherapeutics.co.uk/images/hero.jpg" />

                {/* Inject Local Business Schema JSON-LD */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
            </Head>

            {/* Mailchimp Connected Sites Script */}
            <Script
                id="mcjs"
                strategy="afterInteractive"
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

                {/* Hero Section */}
                <motion.section
                    className="relative min-h-[85vh] py-24 bg-[url('/images/hero.jpg')] bg-cover bg-center flex items-center justify-center text-center text-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/95"></div>

                    <motion.div
                        className="relative z-10 max-w-4xl px-6 mt-24 md:mt-10"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <h1 className="text-4xl md:text-6xl font-serif text-white leading-tight font-medium">
                            Wolverhampton Soft Tissue Therapy &amp; Manual Lymphatic Drainage
                        </h1>
                        <p className="mt-6 text-lg md:text-xl text-gray-200 font-light tracking-wide max-w-2xl mx-auto">
                            Expert clinical therapy in the West Midlands to enable proactive recovery for demanding lifestyles.
                        </p>
                        <CTAButtons className="mt-10" />
                    </motion.div>
                </motion.section>

                {/* Services Section */}
                <section className="py-24 bg-background">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: -15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-serif text-primary mb-4">Our Premium Services</h2>
                        <div className="w-16 h-1 bg-accent mx-auto"></div>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6"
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
                                className="p-8 bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 rounded-sm group flex flex-col items-center text-center"
                                variants={{
                                    hidden: { opacity: 0, y: 15 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                            >
                                <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors duration-300">
                                    <span className="material-icons text-4xl text-accent">
                                        {service.icon}
                                    </span>
                                </div>
                                <h3 className="text-xl font-serif text-primary mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-secondary text-sm leading-relaxed">
                                    {service.description}
                                </p>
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

                <CTASection />

                {/* Footer */}
                <Footer />
            </div>
        </>
    );
}