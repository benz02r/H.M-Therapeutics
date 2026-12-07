import { Inter, Playfair_Display } from "next/font/google";
import { MotionConfig } from "framer-motion";
import MobileCTABar from "../components/MobileCTABar";
import "../styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export default function MyApp({ Component, pageProps }) {
    return (
        <MotionConfig reducedMotion="user">
            <div className={`${inter.variable} ${playfair.variable} font-sans text-secondary`}>
                <Component {...pageProps} />
                <MobileCTABar />
            </div>
        </MotionConfig>
    );
}
