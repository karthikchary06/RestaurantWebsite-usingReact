import { FaInstagram, FaFacebook, FaXTwitter } from "react-icons/fa6";
import SocialIcon from "./SocialIcon";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">

                    {/* Brand */}
                    <div>
                        <h3 className="text-4xl font-bold mb-6 transition-colors duration-300 hover:text-gray-300">
                            FreshBite
                        </h3>
                        <p className="text-gray-400 leading-relaxed">
                            Fresh, healthy meals crafted with premium ingredients.
                            Fast delivery, bold flavors, zero compromise.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-semibold mb-6 text-gray-200">
                            Quick Links
                        </h4>
                        <ul className="space-y-4">
                            {["Home", "Menu", "About Us", "Contact"].map((item) => (
                                <li key={item}><Link to={`/${item.toLowerCase().replace(/\s+/g, "")}`}
                                    className="
                      text-gray-400
                      inline-block
                      transition-all duration-300
                      hover:text-indigo-400
                      hover:underline
                      underline-offset-4
                      hover:translate-x-1
                    "
                                >
                                    {item}
                                </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Address */}
                    <div>
                        <h4 className="text-xl font-semibold mb-6 text-gray-200">
                            Our Location
                        </h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Third Floor, PR R One Towers<br />
                            Gachibowli, Hyderabad – 500032<br /><br />
                            Phone: +91 99912 34567<br />
                            Email: hello@freshbite.com
                        </p>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-xl font-semibold mb-6 text-gray-200">
                            Follow Us
                        </h4>
                        <div className="flex gap-8 justify-center md:justify-start">
                            <SocialIcon
                                href="https://instagram.com"
                                IconComponent={FaInstagram}
                                label="Instagram"
                                brandColor="text-pink-500"
                            />
                            <SocialIcon
                                href="https://facebook.com"
                                IconComponent={FaFacebook}
                                label="Facebook"
                                brandColor="text-blue-500"
                            />
                            <SocialIcon
                                href="https://x.com"
                                IconComponent={FaXTwitter}
                                label="X (Twitter)"
                                brandColor="text-gray-200"
                            />
                        </div>
                        <p className="text-gray-400 mt-3 text-sm">
                            Stay connected for exclusive offers and updates.
                        </p>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm transition-opacity hover:opacity-80">
                    © {new Date().getFullYear()} FreshBite. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;

