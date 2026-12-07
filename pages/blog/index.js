import PageHero from "../../components/PageHero";
import SEO from "../../components/SEO";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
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
            <SEO
                title="Blog | Soft Tissue Therapy & Lymphatic Drainage Advice | HM Therapeutics Wolverhampton"
                description="Expert advice on soft tissue therapy, manual lymphatic drainage, stretch therapy, chronic pain and stress from HM Therapeutics in Wolverhampton."
                keywords="soft tissue therapy blog, lymphatic drainage advice, chronic pain tips, stretch therapy, stress and burnout, massage wolverhampton"
                path="/blog"
                schema={blogSchema}
            />

            <div className="min-h-screen bg-background text-secondary font-sans">
                <Navbar />

                <PageHero
                    eyebrow="Advice & Insights"
                    title="The HM Therapeutics Blog"
                    subtitle="Practical advice on pain, recovery, lymphatic health and feeling your best"
                />

                <section className="py-16 md:py-24 bg-background">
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
