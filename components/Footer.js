import Image from "next/image";
import Link from "next/link";
import { ADDRESS_LINES, MAPS_LINK, NAV_LINKS } from "../lib/site";

export default function Footer() {
    const links = [...NAV_LINKS, { name: "Contact", path: "/contact" }];

    return (
        <footer className="bg-primary text-white pt-16 pb-28 lg:pb-12">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8 mb-8 text-center md:text-left">
                    <div className="md:col-span-2 flex flex-col items-center md:items-start">
                        <Image
                            src="/images/logo-transparent.png"
                            alt="HM Therapeutics Wolverhampton Logo"
                            width={800}
                            height={583}
                            className="mb-6 h-20 w-auto"
                        />
                        <p className="text-gray-400 font-light leading-relaxed max-w-sm">
                            Soft tissue therapy, manual lymphatic drainage, nervous system reset and stretch
                            therapy in Wolverhampton, West Midlands.
                        </p>
                    </div>

                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="text-lg font-serif mb-4 text-white">Quick Links</h3>
                        <nav className="flex flex-col gap-3">
                            {links.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.path}
                                    className="text-gray-400 hover:text-accent uppercase tracking-wider text-xs transition-colors"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="text-lg font-serif mb-4 text-white">Visit Us</h3>
                        <address className="not-italic text-gray-400 font-light space-y-1 text-sm">
                            <p className="text-white">HM Therapeutics</p>
                            {ADDRESS_LINES.map((line) => (
                                <p key={line}>{line}</p>
                            ))}
                        </address>
                        <a
                            href={MAPS_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 text-accent hover:underline text-xs uppercase tracking-wider"
                        >
                            Get Directions
                        </a>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col items-center">
                    <p className="text-sm text-gray-500 font-light">
                        &copy; {new Date().getFullYear()} HM Therapeutics Wolverhampton. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
