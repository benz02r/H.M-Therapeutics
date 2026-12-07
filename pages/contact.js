import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTAButtons from "../components/CTAButtons";
import CTASection from "../components/CTASection";
import BookingForm from "../components/BookingForm";
import { motion } from "framer-motion";
import { ADDRESS_LINES, MAPS_LINK } from "../lib/site";

const bookingBoxes = [
    {
        id: "discovery-call",
        icon: "call",
        eyebrow: "Not sure where to start?",
        title: "Book Your Free Discovery Call",
        description:
            "A free, no obligation call with your therapist. Tell us what is going on, ask any questions and find out how we can help before you commit to anything.",
        requestType: "Free Discovery Call",
        submitLabel: "Request My Free Call",
        messagePlaceholder: "Briefly tell us what you would like help with",
    },
    {
        id: "book-treatment",
        icon: "event_available",
        eyebrow: "Ready to get started?",
        title: "Book a Treatment",
        description:
            "Already know what you need? Request your one hour initial consultation and treatment and we will be in touch to confirm your appointment.",
        requestType: "Treatment Booking",
        submitLabel: "Request My Treatment",
        messagePlaceholder: "Tell us about any specific concerns, injuries or preferred times",
    },
];

export default function Contact() {
    return (
        <>
            <Head>
                <title>Contact Us | Book Your Free Discovery Call | HM Therapeutics Wolverhampton</title>
                <meta
                    name="description"
                    content="Contact HM Therapeutics in Wolverhampton. Book your free discovery call or a soft tissue therapy, manual lymphatic drainage, nervous system reset or stretch therapy treatment."
                />
                <meta
                    name="keywords"
                    content="book soft tissue therapy wolverhampton, book lymphatic drainage wolverhampton, contact HM Therapeutics, free discovery call, massage near me"
                />
                <meta property="og:title" content="Contact Us | HM Therapeutics Wolverhampton" />
                <link rel="canonical" href="https://www.hmtherapeutics.co.uk/contact" />
            </Head>

            <div className="min-h-screen bg-background text-secondary font-sans">
                <Navbar />

                {/* Hero Section */}
                <section className="relative min-h-[50vh] py-24 bg-[url('/images/hero.jpg')] bg-cover bg-center flex items-center justify-center text-white text-center">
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
                            We Are Here to Help
                        </motion.div>
                        <h1 className="text-4xl md:text-6xl font-serif font-medium mb-6">Contact Us</h1>
                        <p className="text-lg md:text-xl font-light tracking-wide text-gray-300 max-w-2xl mx-auto">
                            Book your free discovery call or your treatment below
                        </p>
                        <CTAButtons className="mt-10" />
                    </motion.div>
                </section>

                {/* Two Booking Boxes */}
                <section className="py-24 bg-background">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-10">
                            {bookingBoxes.map((box, index) => (
                                <motion.div
                                    key={box.id}
                                    id={box.id}
                                    className="scroll-mt-28 bg-white p-10 rounded-sm border border-gray-100 shadow-sm border-t-2 border-t-accent flex flex-col"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, duration: 0.7 }}
                                >
                                    <div className="w-14 h-14 bg-background border border-gray-50 rounded-full flex items-center justify-center mb-6">
                                        <span className="material-icons text-2xl text-accent">{box.icon}</span>
                                    </div>
                                    <div className="text-accent uppercase tracking-[0.2em] text-xs font-semibold mb-2">{box.eyebrow}</div>
                                    <h2 className="text-3xl font-serif text-primary mb-3">{box.title}</h2>
                                    <p className="text-secondary font-light text-sm mb-8 leading-relaxed">{box.description}</p>
                                    <BookingForm
                                        idPrefix={box.id}
                                        requestType={box.requestType}
                                        submitLabel={box.submitLabel}
                                        messagePlaceholder={box.messagePlaceholder}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Visit Us & Map */}
                <section className="py-24 bg-white">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid lg:grid-cols-3 gap-10 items-stretch">
                            <motion.div
                                className="bg-background border border-gray-100 p-10 rounded-sm text-center shadow-sm flex flex-col items-center justify-center"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="w-14 h-14 bg-white border border-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="material-icons text-2xl text-accent">location_on</span>
                                </div>
                                <h2 className="text-2xl font-serif text-primary mb-4">Visit Us</h2>
                                <address className="not-italic">
                                    <p className="text-primary font-medium text-sm mb-1">HM Therapeutics</p>
                                    {ADDRESS_LINES.map((line) => (
                                        <p key={line} className="text-secondary font-light text-sm mb-1">{line}</p>
                                    ))}
                                    <p className="text-secondary font-light text-sm mt-3">By appointment only</p>
                                </address>
                                <a
                                    href={MAPS_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-8 inline-block border border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 uppercase tracking-widest text-xs font-semibold transition-colors duration-300 rounded-sm"
                                >
                                    Get Directions
                                </a>
                            </motion.div>

                            <motion.div
                                className="lg:col-span-2 bg-white p-2 border border-gray-100 shadow-sm rounded-sm"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="relative overflow-hidden rounded-sm h-full min-h-[400px]">
                                    <iframe
                                        title="HM Therapeutics location map"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2424.7744695219185!2d-2.1303776233156055!3d52.57368967207534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48709bd1eef79f6d%3A0x1184097c0c649f26!2sH.M%20Therapeutics!5e0!3m2!1sen!2suk!4v1732120674006!5m2!1sen!2suk"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="absolute inset-0 grayscale-[20%]"
                                    ></iframe>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <CTASection title="Let's Reduce Your Pain" subtitle="Start with a free, no obligation discovery call with your therapist" />

                <Footer />
            </div>
        </>
    );
}
