import Head from "next/head";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CTAButtons from "../../components/CTAButtons";
import CTASection from "../../components/CTASection";
import { posts, getPostBySlug, formatDate } from "../../lib/posts";
import { SITE_URL } from "../../lib/site";

export async function getStaticPaths() {
    return { paths: posts.map((p) => ({ params: { slug: p.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
    const post = getPostBySlug(params.slug);
    const related = posts.filter((p) => p.slug !== params.slug).slice(0, 3);
    return { props: { post, related } };
}

function Block({ block }) {
    if (block.type === "h2") return <h2 className="text-2xl md:text-3xl font-serif text-primary mt-12 mb-4">{block.text}</h2>;
    if (block.type === "ul")
        return (
            <ul className="space-y-3 my-6">
                {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                        <span className="material-icons text-accent text-base mt-1">check</span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        );
    return <p className="mb-5">{block.text}</p>;
}

export default function BlogPost({ post, related }) {
    const url = `${SITE_URL}/blog/${post.slug}`;
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        mainEntityOfPage: url,
        image: `${SITE_URL}/images/hero.jpg`,
        author: { "@type": "Person", name: "Hanisha", url: `${SITE_URL}/about` },
        publisher: {
            "@type": "Organization",
            name: "HM Therapeutics",
            logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.png` },
        },
    };

    return (
        <>
            <Head>
                <title>{`${post.title} | HM Therapeutics`}</title>
                <meta name="description" content={post.description} />
                <meta name="keywords" content={post.keywords} />
                <meta property="og:title" content={post.title} />
                <meta property="og:description" content={post.description} />
                <meta property="og:url" content={url} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content={`${SITE_URL}/images/hero.jpg`} />
                <meta property="og:site_name" content="HM Therapeutics" />
                <meta property="og:locale" content="en_GB" />
                <meta name="twitter:card" content="summary_large_image" />
                <link rel="canonical" href={url} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            </Head>

            <div className="min-h-screen bg-background text-secondary font-sans">
                <Navbar />

                <section className="relative min-h-[50vh] py-24 bg-primary flex items-center justify-center text-white text-center">
                    <div className="relative z-10 max-w-4xl mx-auto px-6 mt-16 md:mt-10">
                        <Link href="/blog" className="inline-block mb-4 text-accent uppercase tracking-[0.2em] text-sm font-semibold hover:underline">
                            {post.category}
                        </Link>
                        <h1 className="text-3xl md:text-5xl font-serif font-medium mb-6 leading-tight">{post.title}</h1>
                        <p className="text-sm text-gray-400 uppercase tracking-widest">
                            By Hanisha · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime}
                        </p>
                        <CTAButtons className="mt-10" />
                    </div>
                </section>

                <article className="py-20 bg-white">
                    <div className="max-w-3xl mx-auto px-6 text-secondary font-light leading-relaxed text-lg">
                        {post.content.map((block, i) => (
                            <Block key={i} block={block} />
                        ))}

                        <div className="mt-12 p-8 bg-background border-l-2 border-accent">
                            <p className="font-serif text-primary text-xl mb-2">Ready to feel better?</p>
                            <p className="text-base mb-6">
                                Book a free, no obligation discovery call with Hanisha at HM Therapeutics, Wolverhampton.
                            </p>
                            <Link
                                href="/contact#discovery-call"
                                className="inline-block bg-accent text-white px-8 py-4 uppercase tracking-widest text-xs font-semibold hover:bg-accentHover transition-colors duration-300 rounded-sm"
                            >
                                Book Your Free Discovery Call
                            </Link>
                        </div>
                    </div>
                </article>

                <section className="py-20 bg-background">
                    <div className="max-w-6xl mx-auto px-6">
                        <h2 className="text-2xl md:text-3xl font-serif text-primary mb-10 text-center">More From the Blog</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {related.map((p) => (
                                <Link
                                    key={p.slug}
                                    href={`/blog/${p.slug}`}
                                    className="bg-white border border-gray-100 shadow-sm rounded-sm p-8 hover:shadow-xl transition-shadow duration-300 group"
                                >
                                    <div className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">{p.category}</div>
                                    <h3 className="text-lg font-serif text-primary group-hover:text-accent transition-colors">{p.title}</h3>
                                </Link>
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
