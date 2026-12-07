import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTAButtons from "../components/CTAButtons";
import CTASection from "../components/CTASection";
import { motion } from "framer-motion";
import { faqs, faqSchema } from "../lib/faqs";

const policyItems = [
    {
        icon: "payments",
        title: "Deposits",
        description: "All bookings require a deposit, which will be deducted from your final total.",
        highlight: true,
    },
    {
        icon: "event_busy",
        title: "Cancellations & Rescheduling",
        description: "A minimum of 24 hours notice is required for cancellations or rescheduling. Failure to do so will result in a charge.",
        highlight: true,
    },
    {
        icon: "person_off",
        title: "No Shows",
        description: "Clients who do not show up for their appointment will be charged the full price of the session.",
        highlight: true,
    },
    {
        icon: "schedule",
        title: "Initial Consultations",
        description: "All initial consultations are an hour, giving your therapist time to understand your needs before treatment.",
    },
    {
        icon: "assignment",
        title: "Consultation Form",
        description: "Once you have booked, a consultation form will be sent via email. This must be completed at least one hour before your appointment.",
    },
];

const highlights = [
    { icon: "payments", title: "Deposit", text: "Deducted from your final total" },
    { icon: "update", title: "24 Hours", text: "Cancellation notice required" },
    { icon: "call", title: "Free Discovery Call", text: "No obligation chat with your therapist" },
];

const steps = [
    { step: "1", title: "Free Discovery Call", description: "A no obligation call with your therapist to talk through your goals" },
    { step: "2", title: "Pay Deposit", description: "Secure your appointment with a deposit, deducted from your final total" },
    { step: "3", title: "Complete Form", description: "Fill out the consultation form sent to your email at least 1 hour before" },
    { step: "4", title: "Your Treatment", description: "Your one hour initial consultation and personalised treatment" },
];

export default function FAQs() {
    return (
        <>
            <Head>
                <title>FAQs & Booking Policy | HM Therapeutics Wolverhampton</title>
                <meta
                    name="description"
                    content="Answers to common questions about soft tissue therapy, manual lymphatic drainage and stretch therapy at HM Therapeutics Wolverhampton, plus our booking and deposit policy."
                />
                <meta
                    name="keywords"
                    content="soft tissue therapy FAQs, lymphatic drainage questions, does massage hurt, how often should I get a massage, booking policy wolverhampton"
                />
                <meta property="og:title" content="FAQs & Booking Policy | HM Therapeutics Wolverhampton" />
                <meta property="og:description" content="Everything you need to know before your first treatment with HM Therapeutics." />
                <meta property="og:url" content="https://www.hmtherapeutics.co.uk/faqs" />
                <meta property="og:type" content="website" />
                <meta property="og:image" content="https://www.hmtherapeutics.co.uk/images/hero.jpg" />
                <meta property="og:site_name" content="HM Therapeutics" />
                <meta property="og:locale" content="en_GB" />
                <meta name="twitter:card" content="summary_large_image" />
                <link rel="canonical" href="https://www.hmtherapeutics.co.uk/faqs" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            </Head>

            <div className="min-h-screen bg-background text-secondary font-sans">
                <Navbar />

                {/* Hero Section */}
                <section className="relative min-h-[50vh] py-24 bg-primary flex items-center justify-center text-white text-center">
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
                            Your Questions Answered
                        </motion.div>
                        <h1 className="text-4xl md:text-6xl font-serif font-medium mb-6">FAQs</h1>
                        <p className="text-lg md:text-xl font-light tracking-wide text-gray-300 max-w-2xl mx-auto">
                            Everything you need to know before your first treatment
                        </p>
                        <CTAButtons className="mt-10" />
                    </motion.div>
                </section>

                {/* Key Highlights */}
                <section className="py-12 bg-white border-b border-gray-100">
                    <div className="max-w-5xl mx-auto px-6">
                        <div className="grid md:grid-cols-3 gap-6">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    className="bg-background border border-gray-100 p-8 rounded-sm text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * (index + 1) }}
                                >
                                    <div className="text-accent mb-3 flex justify-center">
                                        <span className="material-icons text-4xl">{item.icon}</span>
                                    </div>
                                    <div className="text-sm font-semibold uppercase tracking-widest text-primary">{item.title}</div>
                                    <div className="text-xs text-secondary mt-2 font-light">{item.text}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-24 bg-background">
                    <div className="max-w-4xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: -15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Frequently Asked Questions</h2>
                            <div className="w-16 h-[1px] bg-accent mx-auto"></div>
                        </motion.div>

                        <div className="space-y-6">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={faq.question}
                                    className="bg-white p-8 border border-gray-50 rounded-sm shadow-sm"
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05, duration: 0.6 }}
                                >
                                    <h3 className="text-lg font-serif text-primary mb-3 flex items-start gap-3">
                                        <span className="material-icons text-accent mt-0.5">help_outline</span>
                                        {faq.question}
                                    </h3>
                                    <p className="text-secondary text-sm font-light leading-relaxed pl-9">{faq.answer}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Booking Policy */}
                <section className="py-24 bg-white">
                    <div className="max-w-5xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: -15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Booking Policy</h2>
                            <div className="w-16 h-[1px] bg-accent mx-auto mb-6"></div>
                            <p className="text-lg text-secondary font-light">
                                By booking an appointment you agree to the following
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {policyItems.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    className={`bg-background p-8 border ${
                                        item.highlight ? "border-accent shadow-md" : "border-gray-100 shadow-sm"
                                    } rounded-sm hover:shadow-lg transition-shadow duration-300`}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                >
                                    <div className="flex items-start gap-5">
                                        <div className="w-12 h-12 bg-white border border-gray-50 rounded-full flex items-center justify-center flex-shrink-0">
                                            <span className="material-icons text-2xl text-accent">{item.icon}</span>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-serif text-primary mb-3">{item.title}</h3>
                                            <p className="text-secondary text-sm font-light leading-relaxed">{item.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* What to Expect */}
                <section className="py-24 bg-background">
                    <div className="max-w-5xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: -15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">What to Expect</h2>
                            <div className="w-16 h-[1px] bg-accent mx-auto mb-6"></div>
                            <p className="text-lg text-secondary font-light">Your journey from first call to treatment</p>
                        </motion.div>

                        <div className="grid md:grid-cols-4 gap-10">
                            {steps.map((item, index) => (
                                <motion.div
                                    key={item.step}
                                    className="text-center flex flex-col items-center"
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                >
                                    <div className="w-16 h-16 bg-white border border-gray-100 text-accent rounded-full flex items-center justify-center text-2xl font-serif mb-6 shadow-sm">
                                        {item.step}
                                    </div>
                                    <h3 className="text-lg font-serif text-primary mb-3">{item.title}</h3>
                                    <p className="text-secondary text-sm font-light leading-relaxed">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <CTASection title="Still Have Questions?" subtitle="Book a free, no obligation discovery call and ask your therapist anything" />

                <Footer />
            </div>
        </>
    );
}
