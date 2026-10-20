import React from "react";
import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaApple, FaGooglePlay } from "react-icons/fa";

type FooterLink = {
    title: string;
    links: { name: string; href: string }[];
};

const footerData: FooterLink[] = [
    {
        title: "Company",
        links: [
            { name: "About us", href: "#" },
            { name: "Careers", href: "#" },
            { name: "Press", href: "#" },
            { name: "Blog", href: "#" },
        ],
    },
    {
        title: "Explore",
        links: [
            { name: "Destinations", href: "#" },
            { name: "Tours", href: "#" },
            { name: "Activities", href: "#" },
            { name: "City Guides", href: "#" },
        ],
    },
    {
        title: "Support",
        links: [
            { name: "Help Center", href: "#" },
            { name: "Cancellation Options", href: "#" },
            { name: "Safety Information", href: "#" },
            { name: "Contact Us", href: "#" },
        ],
    },
    {
        title: "Legal",
        links: [
            { name: "Terms & Conditions", href: "#" },
            { name: "Privacy Policy", href: "#" },
            { name: "Cookie Policy", href: "#" },
        ],
    },
];

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Top Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">

                    {/* Brand */}
                    <div>
                        <img src="/TripezaGo.svg" alt="DUBAI TOUR" className="h-16 w-auto bg-white mb-4" />
                    </div>

                    {/* Links */}
                    {footerData.map((section) => (
                        <div key={section.title}>
                            <h3 className="text-white font-medium mb-3">
                                {section.title}
                            </h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="hover:text-white text-sm transition"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* App Download */}
                    <div>
                        <h3 className="text-white font-medium mb-3">
                            Get the app
                        </h3>
                        <div className="space-y-3">
                            <button className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded hover:bg-gray-700 w-full">
                                <FaApple />
                                <span className="text-sm">App Store</span>
                            </button>
                            <button className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded hover:bg-gray-700 w-full">
                                <FaGooglePlay />
                                <span className="text-sm">Google Play</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 my-8" />

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} YourBrand. All rights reserved.
                    </p>

                    {/* Socials */}
                    <div className="flex gap-4 text-lg">
                        <a href="#" className="hover:text-white">
                            <FaFacebook />
                        </a>
                        <a href="#" className="hover:text-white">
                            <FaTwitter />
                        </a>
                        <a href="#" className="hover:text-white">
                            <FaInstagram />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;