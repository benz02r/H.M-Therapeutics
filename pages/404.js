import Link from "next/link";
import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function NotFound() {
    return (
        <>
            <Head>
                <title>Page Not Found | HM Therapeutics</title>
                <meta name="robots" content="noindex" />
            </Head>
            <div className="min-h-screen bg-background flex flex-col">
                <Navbar />
                <section className="flex-grow bg-primary text-white flex items-center justify-center text-center px-6 pt-32 pb-24 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,160,89,0.18),_transparent_60%)]" />
                    <div className="relative max-w-xl">
                        <div className="font-serif text-7xl md:text-8xl text-accent mb-4">404</div>
                        <h1 className="font-serif text-3xl md:text-4xl mb-4">This page has moved or doesn&apos;t exist</h1>
                        <p className="text-gray-300 font-light mb-10">Let&apos;s get you back on track.</p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Link href="/" className="bg-accent hover:bg-accentHover text-white px-8 py-4 uppercase tracking-widest text-xs font-semibold rounded-sm transition-colors">
                                Back to Home
                            </Link>
                            <Link href="/services" className="border border-white/60 hover:border-accent hover:text-accent px-8 py-4 uppercase tracking-widest text-xs font-semibold rounded-sm transition-colors">
                                View Services
                            </Link>
                        </div>
                    </div>
                </section>
                <Footer />
            </div>
        </>
    );
}
