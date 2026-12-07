import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTAButtons from "../components/CTAButtons";
import CTASection from "../components/CTASection";
import { motion } from "framer-motion";

const specialisms = [
    {
        icon: "healing",
        title: "Soft Tissue Therapy",
        description: "Targeted hands on treatment to reduce chronic pain, release tension and improve mobility, without the need for medication.",
    },
    {
        icon: "water_drop",
        title: "Manual Lymphatic Drainage",
        description: "A gentle, rhythmic technique to ease water retention and swelling, support immunity and calm the nervous system.",
    },
    {
        icon: "accessibility_new",
        title: "Stretch Therapy",
        description: "Assisted stretching to improve flexibility and mobility, reduce imbalances and support injury prevention and recovery.",
    },
];

const values = [
    {
        title: "Personalised Care",
        description: "Every client receives a customised treatment plan tailored to their unique needs and goals.",
        icon: "person",
    },
    {
        title: "Evidence Based Practice",
        description: "Combining scientific knowledge with proven therapeutic techniques for optimal results.",
        icon: "science",
    },
    {
        title: "Continuous Learning",
        description: "Staying updated with the latest advancements in soft tissue therapy and recovery.",
        icon: "auto_stories",
    },
];

export default function About() {
    return (
        <>
            <Head>
                <title>About Hanisha | Soft Tissue Therapist Wolverhampton | HM Therapeutics</title>
                <meta
                    name="description"
                    content="Meet Hanisha, founder of HM Therapeutics in Wolverhampton. A soft tissue therapist with a BSc in Biochemistry, specialising in soft tissue therapy, manual lymphatic drainage and stretch therapy."
                />
                <meta
                    name="keywords"
                    content="soft tissue therapist wolverhampton, manual lymphatic drainage therapist, stretch therapist west midlands, qualified therapist wolverhampton, chronic pain therapist"
                />
                <meta property="og:title" content="About Hanisha | Soft Tissue Therapist Wolverhampton | HM Therapeutics" />
                <meta property="og:description" content="Meet Hanisha, a dedicated soft tissue therapist helping people across the West Midlands get back to doing what they love." />
                <link rel="canonical" href="https://www.hmtherapeutics.co.uk/about" />
            </Head>

            <div className="min-h-screen bg-background text-secondary font-sans">
                <Navbar />

                {/* Hero Section */}
                <section className="relative min-h-[60vh] py-24 bg-[url('/images/about.jpg')] bg-cover bg-center flex items-center justify-center text-center text-white">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/95"></div>
                    <motion.div
                        className="relative z-10 max-w-4xl mx-auto px-6 mt-16 md:mt-0"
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
                            Meet Your Therapist
                        </motion.div>
                        <h1 className="text-4xl md:text-6xl font-serif text-white leading-tight font-medium">
                            About HM Therapeutics
                        </h1>
                        <p className="mt-6 text-lg md:text-xl text-gray-200 font-light tracking-wide max-w-2xl mx-auto">
                            Your journey to wellness and healing through expert soft tissue therapy
                        </p>
                        <CTAButtons className="mt-10" />
                    </motion.div>
                </section>

                {/* Main Story Section */}
                <section className="py-24 bg-background">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            {/* Image Section */}
                            <motion.div
                                className="order-2 md:order-1 relative"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                            >
                                <div className="relative bg-white p-2 border border-gray-100 shadow-sm">
                                    <Image
                                        src="/images/about.jpg"
                                        alt="Hanisha, soft tissue therapist at HM Therapeutics Wolverhampton"
                                        width={600}
                                        height={400}
                                        className="w-full h-auto object-cover grayscale-[20%]"
                                        priority
                                    />
                                </div>

                                {/* Floating Stats Card */}
                                <motion.div
                                    className="absolute -bottom-8 -right-4 md:-right-8 bg-primary text-white p-8 shadow-xl border-t border-accent"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4, duration: 0.6 }}
                                >
                                    <div className="text-4xl font-serif text-accent mb-1">205+</div>
                                    <div className="text-xs uppercase tracking-widest text-gray-300">Happy Clients</div>
                                </motion.div>
                            </motion.div>

                            {/* Text Content */}
                            <motion.div
                                className="order-1 md:order-2"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                            >
                                <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">
                                    Meet Hanisha
                                </h2>

                                <div className="space-y-5 text-secondary leading-relaxed font-light">
                                    <p>
                                        <strong className="text-primary font-medium">Hanisha</strong> is the founder of HM Therapeutics.
                                        Her journey into soft tissue therapy began with a fascination for the human body and its
                                        remarkable ability to heal itself.
                                    </p>

                                    <p>
                                        With a <strong className="text-primary font-medium">Bachelor of Science (BSc) in Biochemistry</strong>,
                                        Hanisha discovered her true passion for anatomy and the mechanics of human movement. This
                                        scientific foundation enabled her to provide evidence based treatments with a clinical touch
                                        that delivers real results.
                                    </p>

                                    <p>
                                        As a dedicated <strong className="text-primary font-medium">Soft Tissue Therapist</strong>, Hanisha
                                        works with individuals from all walks of life. She has worked with a wide range of people, from
                                        high performing athletes to those dealing with chronic pain, from stressed individuals to people
                                        dealing with poor lymphatic health.
                                    </p>

                                    <p>
                                        Hanisha has been helping people just like you for years; people who want to be healthy and get
                                        the most enjoyment out of life. We believe people aged 34+ shouldn&apos;t feel like they&apos;re 60
                                        in the prime years of their life. If you&apos;d like to know more about how HM Therapeutics can
                                        help you live life to the fullest and get you back to doing what you love, we invite you to a
                                        <strong className="text-primary font-medium"> free, no obligation discovery call</strong>.
                                    </p>
                                </div>

                                {/* CTA Button */}
                                <div className="mt-10">
                                    <Link
                                        href="/contact#discovery-call"
                                        className="inline-block bg-accent text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-accentHover transition-colors duration-300 rounded-sm shadow-sm"
                                    >
                                        Book Your Free Discovery Call
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Specialisms Section */}
                <section className="py-24 bg-primary text-white">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: -15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-serif mb-4">How Hanisha Can Help</h2>
                            <div className="w-16 h-[1px] bg-accent mx-auto mb-6"></div>
                            <p className="text-lg text-gray-400 font-light max-w-2xl mx-auto">
                                Three specialist treatments, one goal: getting you back to doing what you love
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {specialisms.map((qual, index) => (
                                <motion.div
                                    key={index}
                                    className="p-8 border border-gray-800 hover:border-accent/50 transition-colors duration-300 bg-white/5 backdrop-blur-sm"
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="material-icons text-3xl text-accent">{qual.icon}</span>
                                        <h3 className="text-xl font-serif">{qual.title}</h3>
                                    </div>
                                    <p className="text-gray-400 font-light leading-relaxed">{qual.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-24 bg-white">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: -15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Our Core Values</h2>
                            <div className="w-16 h-[1px] bg-accent mx-auto mb-6"></div>
                            <p className="text-lg text-secondary font-light max-w-2xl mx-auto">
                                The principles that guide every treatment
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-10">
                            {values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-background p-10 border border-gray-100 hover:shadow-lg transition-shadow duration-300 text-center flex flex-col items-center"
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, duration: 0.6 }}
                                >
                                    <div className="w-14 h-14 bg-white shadow-sm rounded-full flex items-center justify-center mb-6 border border-gray-50">
                                        <span className="material-icons text-2xl text-accent">{value.icon}</span>
                                    </div>
                                    <h3 className="text-xl font-serif text-primary mb-4">{value.title}</h3>
                                    <p className="text-secondary font-light leading-relaxed text-sm">{value.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="py-24 bg-background">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="mb-10 text-accent">
                                <span className="text-6xl font-serif leading-none opacity-50 block mb-2">&ldquo;</span>
                                <p className="text-xl md:text-2xl font-serif text-primary italic max-w-2xl mx-auto">
                                    My mission is simple: let&apos;s get you back to doing what you love, in the way you love to do it.
                                </p>
                                <p className="mt-6 text-xs uppercase tracking-widest text-secondary font-semibold">Hanisha, Founder</p>
                            </div>

                            <div className="mt-12">
                                <Link
                                    href="/services"
                                    className="inline-block border border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold transition-colors duration-300 rounded-sm"
                                >
                                    Explore Our Services
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <CTASection />

                {/* Footer */}
                <Footer />
            </div>
        </>
    );
}