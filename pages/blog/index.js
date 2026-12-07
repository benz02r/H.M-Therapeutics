import Head from "next/head";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CTAButtons from "../../components/CTAButtons";
import CTASection from "../../components/CTASection";
import { motion } from "framer-motion";
import { posts, formatDate } from "../../lib/posts";
import { SITE_URL } from "../../lib/site";

export default function Blog() {
    const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

    const blogSchema = {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "HM Therapeutics Blog",
        url: `${SITE_URL}/blog`,
        blogPost: sorted.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE_URL}/blog/${p.slug}`,
            datePublished: p.date,
        })),
    };

    return (
        <>
            <Head>
                <title>Blog | Soft Tissue Therapy & Lymphatic Drainage Advice | HM Therapeutics Wolverhampton</title>
                <meta
                    name="description"
                    content="Expert advice on soft tissue therapy, manual lymphatic drainage, stretch therapy, chronic pain and stress from HM Therapeutics in Wolverhampton."
                />
                <meta name="keywords" content="soft tissue therapy blog, lymphatic drainage advice, chronic pain tips, stretch therapy, stress and burnout, massage wolverhampton" />
                <meta property="og:title" content="Blog | HM Therapeutics Wolverhampton" />
                <meta property="og:url" content={`${SITE_URL}/blog`} />
                <meta property="og:image" content={`${SITE_URL}/images/hero.jpg`} />
                <link rel="canonical" href={`${SITE_URL}/blog`} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
            </Head>

            <div className="min-h-screen bg-background text-secondary font-sans">
                <Navbar />

                <section className="relative min-h-[50vh] py-24 bg-primary flex items-center justify-center text-white text-center">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary/95"></div>
                    <motion.div
                        className="relative z-10 max-w-4xl mx-auto px-6 mt-16 md:mt-10"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <div className="inline-block mb-4 text-accent uppercase tracking-[0.2em] text-sm font-semibold">
                            Advice & Insights
                        </div>
                        <h1 className="text-4xl md:text-6xl font-serif font-medium mb-6">The HM Therapeutics Blog</h1>
                        <p className="text-lg md:text-xl font-light tracking-wide text-gray-300 max-w-2xl mx-auto">
                            Practical advice on pain, recovery, lymphatic health and feeling your best
                        </p>
                        <CTAButtons className="mt-10" />
                    </motion.div>
                </section>

                <section className="py-24 bg-background">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {sorted.map((post, index) => (
                                <motion.article
                                    key={post.slug}
                                    className="bg-white border border-gray-100 shadow-sm rounded-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: (index % 3) * 0.1, duration: 0.6 }}
                                >
                                    <Link href={`/blog/${post.slug}`} className="p-8 flex flex-col flex-grow group">
                                        <div className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">{post.category}</div>
                                        <h2 className="text-xl font-serif text-primary mb-3 group-hover:text-accent transition-colors">{post.title}</h2>
                                        <p className="text-secondary text-sm font-light leading-relaxed flex-grow">{post.description}</p>
                                        <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                                            <time dateTime={post.date}>{formatDate(post.date)}</time>
                                            <span>{post.readTime}</span>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>

                <CTASection />

                <Footer />
            </div>
        </>
    );
}
