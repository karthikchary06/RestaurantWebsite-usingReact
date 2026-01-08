import React from "react";


function ContactCard({ children }) {
    return <div className="bg-white rounded-xl shadow-xl p-8">{children}</div>;
}

function Contact() {
    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-6xl mx-auto px-4">
                {/* Page Title */}
                <h1 className="text-5xl font-bold text-center mb-16 text-gray-800">
                    Contact Us
                </h1>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* LEFT: Contact Form */}
                    <ContactCard>
                        <h2 className="text-3xl font-bold mb-8 text-indigo-600">
                            Get in Touch
                        </h2>
                        <form className="space-y-6">
                            <div>
                                <label className="block text-lg font-medium text-gray-700 mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"

                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600"
                                    placeholder="Your name"
                                />
                            </div>
                            <div>
                                <label className="block text-lg font-medium text-gray-700 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600"
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div>
                                <label className="block text-lg font-medium text-gray-700 mb-2">
                                    Message
                                </label>
                                <textarea
                                    rows="6"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600"
                                    placeholder="Write your message here..."
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-lg transition"
                            >
                                Send Message
                            </button>
                        </form>
                    </ContactCard>

                    {/* RIGHT: Info + Map */}
                    <div className="space-y-8">
                        <ContactCard>
                            <h2 className="text-3xl font-bold mb-6 text-indigo-600">Visit Us</h2>
                            <p className="text-lg text-gray-700 mb-2">
                                <strong>Address:</strong><br />
                                Third Floor, PR R One Towers, Plot No 59, DLF Rd, near Radisson Hotel, Jayabheri Enclave, <br />
                                Gachibowli, Hyderabad, Telangana 500032
                            </p>
                            <p className="text-lg text-gray-700 mb-2">
                                <strong>Phone:</strong> +91 (079) 932 56679
                            </p>
                            <p className="text-lg text-gray-700">
                                <strong>Email:</strong> info@SecurXperts.com
                            </p>
                        </ContactCard>

                        <ContactCard>
                            <h2 className="text-3xl font-bold mb-6 text-indigo-600">Opening Hours</h2>
                            <ul className="space-y-3 text-lg text-gray-700">
                                <li><strong>Mon - Fri:</strong> 10:00 AM - 07:00 PM</li>
                                <li><strong>Sat:</strong> 11:00 AM - 06:00 PM</li>

                            </ul>
                        </ContactCard>

                        {/* Replace the src with your own Google Maps embed link */}
                        <ContactCard>

                            <div className="rounded-xl overflow-hidden shadow-xl">
                                <h3 className="text-xl font-bold mb-4 text-indigo-600">
                                    Our Location
                                </h3>
                                <div className="rounded-xl overflow-hidden h-96">
                                    <iframe
                                        title="Our Location"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1903.1157988120717!2d78.35773269999999!3d17.4486258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93bd0fe1925d%3A0x896595fc10367bbe!2sDLF%20Rd%2C%20Gachibowli%2C%20Hyderabad%2C%20Telangana%20500032!5e0!3m2!1sen!2sin!4v1767333951636!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>
                        </ContactCard>


                    </div>

                </div>
            </div>
        </div>
    );
}

export default Contact;

