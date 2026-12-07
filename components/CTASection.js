import { motion } from "framer-motion";
import CTAButtons from "./CTAButtons";

export default function CTASection({
    title = "Ready to Get Back to Doing What You Love?",
    subtitle = "Start with a free, no obligation discovery call and let's build a plan that works for you",
}) {
    return (
        <section className="py-16 md:py-24 bg-accent text-white">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl md:text-4xl font-serif mb-6">{title}</h2>
                    <p className="text-lg font-light mb-10 opacity-90 max-w-xl mx-auto">{subtitle}</p>
                    <CTAButtons variant="accent" />
                </motion.div>
            </div>
        </section>
    );
}
